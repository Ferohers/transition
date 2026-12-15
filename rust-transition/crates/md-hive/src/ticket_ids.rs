use crate::manager::HiveManager;
use serde_json::Value;
use std::path::Path;

impl HiveManager {
    pub(crate) fn default_ticket_prefix(&self, root: &Path) -> String {
        let base = root
            .parent()
            .and_then(|h| h.file_name())
            .and_then(|n| n.to_str())
            .unwrap_or("");
        let mut letters: String = base
            .split(|c: char| !c.is_alphanumeric())
            .filter_map(|part| part.chars().next())
            .filter(|c| c.is_ascii_alphanumeric())
            .map(|c| c.to_ascii_uppercase())
            .collect();
        if letters.len() < 2 {
            letters = base
                .chars()
                .filter(|c| c.is_ascii_alphanumeric())
                .take(3)
                .map(|c| c.to_ascii_uppercase())
                .collect();
        }
        if letters.len() >= 2 {
            letters.truncate(4);
            letters
        } else {
            "MD".to_string()
        }
    }

    pub(crate) fn auto_key_tasks(&self, root: &Path, ledger: &mut Value) -> usize {
        let fallback_prefix = self.default_ticket_prefix(root);
        let Some(obj) = ledger.as_object_mut() else {
            return 0;
        };
        let Some(tasks_arr) = obj.get("tasks").and_then(|v| v.as_array()) else {
            return 0;
        };
        let needs_key = tasks_arr.iter().any(|t| {
            t.get("id")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .unwrap_or("")
                .is_empty()
        });
        if !needs_key {
            return 0;
        }
        let mut prefix = obj
            .get("ticket")
            .and_then(|t| t.get("prefix"))
            .and_then(|v| v.as_str())
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or(&fallback_prefix)
            .to_string();
        if prefix.is_empty() {
            prefix = "MD".to_string();
        }
        let mut next_num = obj
            .get("ticket")
            .and_then(|t| t.get("next"))
            .and_then(|v| v.as_u64())
            .filter(|&n| n >= 1)
            .unwrap_or(1);
        let existing_ids: std::collections::HashSet<String> = tasks_arr
            .iter()
            .filter_map(|t| {
                t.get("id")
                    .and_then(|v| v.as_str())
                    .map(ToString::to_string)
            })
            .collect();
        let mut assigned = 0usize;
        if let Some(list) = obj.get_mut("tasks").and_then(|v| v.as_array_mut()) {
            for card in list {
                let Some(card_obj) = card.as_object_mut() else {
                    continue;
                };
                let missing = card_obj
                    .get("id")
                    .and_then(|v| v.as_str())
                    .map(str::trim)
                    .unwrap_or("")
                    .is_empty();
                if missing {
                    let mut candidate = format!("{prefix}-{next_num}");
                    while existing_ids.contains(&candidate) {
                        next_num += 1;
                        candidate = format!("{prefix}-{next_num}");
                    }
                    card_obj.insert("id".to_string(), Value::String(candidate));
                    next_num += 1;
                    assigned += 1;
                }
            }
        }
        if assigned > 0 {
            let ticket = obj
                .entry("ticket".to_string())
                .or_insert_with(|| serde_json::json!({}));
            if let Some(t_obj) = ticket.as_object_mut() {
                t_obj.insert("prefix".to_string(), Value::String(prefix));
                t_obj.insert("next".to_string(), Value::Number(next_num.into()));
            }
            self.append_log(&serde_json::json!({
                "kind": "tasks-keyed",
                "count": assigned,
            }));
        }
        assigned
    }
}
