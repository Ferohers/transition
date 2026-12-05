//! Skill activity observed in the Antigravity CLI 1.5.22 hook and transcript formats.

use md_core::repo_fs::{is_safe_id, open_nofollow_read, safe_resolve};
use serde::Deserialize;
use serde_json::Value;
use std::{
    io::{Read, Seek, SeekFrom},
    path::Path,
};

pub struct ObservedSkillLoad {
    pub skill_id: String,
    pub session_id: String,
    pub tool_use_id: String,
}

#[derive(Deserialize)]
struct TranscriptStep {
    step_index: u64,
    source: String,
    #[serde(rename = "type")]
    kind: String,
    content: Option<String>,
}

fn office_skill_at(agent_dir: &Path, path: &str) -> Option<String> {
    let root = agent_dir.join("agy-skill-workspace/.agents/skills");
    let root = root.canonicalize().ok()?;
    let file = Path::new(path);
    if !file.is_absolute() || file.file_name()?.to_str()? != "SKILL.md" {
        return None;
    }
    let id = file.parent()?.file_name()?.to_str()?;
    if !is_safe_id(id) {
        return None;
    }
    let resolved = safe_resolve(root.to_str()?, &format!("{id}/SKILL.md"))?;
    (file.canonicalize().ok()? == resolved && resolved.is_file()).then(|| id.to_owned())
}

pub fn observed_skill_load(
    payload: &Value,
    agent_dir: &Path,
    user_home: Option<&Path>,
) -> Option<ObservedSkillLoad> {
    let session_id = payload["conversationId"]
        .as_str()
        .filter(|id| is_safe_id(id))?;
    if !payload["error"].as_str()?.is_empty() {
        return None;
    }
    let (skill_id, tool_use_id) = match payload["hookEventName"].as_str()? {
        "PostToolUse" => {
            let call = &payload["toolCall"];
            if call["name"] != "read_file" || payload["result"].as_str()?.is_empty() {
                return None;
            }
            let args = &call["args"];
            if args["StartLine"].as_u64().is_some_and(|line| line > 1)
                || !args["EndLine"].is_null()
                || args["ByteOffset"].as_u64().is_some_and(|offset| offset > 0)
            {
                return None;
            }
            let id = call["id"].as_str().filter(|id| is_safe_id(id))?;
            (
                office_skill_at(agent_dir, args["Path"].as_str()?)?,
                id.to_owned(),
            )
        }
        "Stop" => slash_skill(payload, agent_dir, user_home?, session_id)?,
        _ => return None,
    };
    Some(ObservedSkillLoad {
        skill_id,
        session_id: session_id.to_owned(),
        tool_use_id,
    })
}

fn slash_skill(
    payload: &Value,
    agent_dir: &Path,
    user_home: &Path,
    session: &str,
) -> Option<(String, String)> {
    let prompt = payload["lastUserInput"].as_str()?;
    let skill = prompt.strip_prefix('/')?.split_whitespace().next()?;
    if !is_safe_id(skill) {
        return None;
    }

    // Open only the transcript for this conversation in Agy's own data directory.
    let brain = user_home.join(".gemini/antigravity-cli/brain");
    let transcript = safe_resolve(
        brain.to_str()?,
        &format!("{session}/.system_generated/logs/transcript_full.jsonl"),
    )?;
    if Path::new(payload["transcriptPath"].as_str()?)
        .canonicalize()
        .ok()?
        != transcript
    {
        return None;
    }
    let mut file = open_nofollow_read(&transcript).ok()?;
    const MAX_TAIL_BYTES: u64 = 256 * 1024;
    let end = file.metadata().ok()?.len();
    let start = end.saturating_sub(MAX_TAIL_BYTES);
    file.seek(SeekFrom::Start(start)).ok()?;
    let mut tail = Vec::new();
    file.take(MAX_TAIL_BYTES).read_to_end(&mut tail).ok()?;
    // Ignore a partial first line after seeking and look only at the latest user turn.
    let tail = if start == 0 {
        &tail[..]
    } else {
        &tail[tail.iter().position(|byte| *byte == b'\n')? + 1..]
    };
    let step = tail
        .rsplit(|byte| *byte == b'\n')
        .filter_map(|line| serde_json::from_slice::<TranscriptStep>(line).ok())
        .find(|step| step.source == "USER_EXPLICIT" && step.kind == "USER_INPUT")?;
    let request = format!("<USER_REQUEST>\n{prompt}\n</USER_REQUEST>\n<ADDITIONAL_METADATA>\n");
    let content = step.content?;
    let metadata = content
        .strip_prefix(&request)?
        .split_once("\n</ADDITIONAL_METADATA>")?
        .0;
    let marker = format!(
        "\n/{skill} is a [Slash Command]:\n<SKILL>The user has explicitly invoked the ({skill}) skill. You must strictly follow the instructions in this skill to process their request. The path to the skill file is:\n"
    );
    let path = metadata.split_once(&marker)?.1.lines().next()?;
    (office_skill_at(agent_dir, path)?.as_str() == skill)
        .then(|| (skill.to_owned(), format!("slash_{}", step.step_index)))
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;
    use std::fs;

    #[test]
    fn records_completed_reads_and_native_slash_expansion_only_in_the_agents_inventory() {
        let home = std::env::temp_dir().join(format!("agy-history-test-{}", std::process::id()));
        let agent = home.join("agent");
        let skill_path = agent.join("agy-skill-workspace/.agents/skills/signup/SKILL.md");
        fs::create_dir_all(skill_path.parent().unwrap()).unwrap();
        fs::write(&skill_path, "fixture skill").unwrap();
        let mut read = json!({
            "hookEventName": "PostToolUse", "conversationId": "abc-123",
            "error": "", "result": "skill text",
            "toolCall": {"name":"read_file", "id":"call_1", "args":{"Path":skill_path}},
        });
        assert_eq!(
            observed_skill_load(&read, &agent, None).unwrap().skill_id,
            "signup"
        );
        read["hookEventName"] = json!("PreToolUse");
        assert!(observed_skill_load(&read, &agent, None).is_none());
        read["hookEventName"] = json!("PostToolUse");
        read["error"] = json!("permission denied");
        assert!(observed_skill_load(&read, &agent, None).is_none());
        read["error"] = json!("");
        read["toolCall"]["args"]["StartLine"] = json!(14);
        assert!(observed_skill_load(&read, &agent, None).is_none());
        assert!(observed_skill_load(&read, &home.join("other-agent"), None).is_none());

        let transcript = home.join(
            ".gemini/antigravity-cli/brain/abc-123/.system_generated/logs/transcript_full.jsonl",
        );
        fs::create_dir_all(transcript.parent().unwrap()).unwrap();
        let prompt = "/signup Return a fixture result.";
        let stop = json!({
            "hookEventName": "Stop", "conversationId": "abc-123", "error": "",
            "lastUserInput": prompt, "transcriptPath": transcript,
        });
        let content = format!(
            "<USER_REQUEST>\n{prompt}\n</USER_REQUEST>\n<ADDITIONAL_METADATA>\n\n/signup is a [Slash Command]:\n<SKILL>The user has explicitly invoked the (signup) skill. You must strictly follow the instructions in this skill to process their request. The path to the skill file is:\n{}\nHere are its contents:\nfixture skill</SKILL>\n</ADDITIONAL_METADATA>",
            skill_path.display()
        );
        let mut row = json!({ "source":"USER_EXPLICIT", "type":"USER_INPUT", "step_index": 12, "content":content });
        fs::write(&transcript, format!("{row}\n")).unwrap();
        let load = observed_skill_load(&stop, &agent, Some(&home)).unwrap();
        assert_eq!(load.tool_use_id, "slash_12");
        let mut wrong = stop.clone();
        wrong["conversationId"] = json!("another-session");
        assert!(observed_skill_load(&wrong, &agent, Some(&home)).is_none());
        row["content"] = json!(format!("<USER_REQUEST>\n{prompt}\n</USER_REQUEST>"));
        fs::write(&transcript, format!("{row}\n")).unwrap();
        assert!(observed_skill_load(&stop, &agent, Some(&home)).is_none());
        fs::remove_dir_all(home).unwrap();
    }
}
