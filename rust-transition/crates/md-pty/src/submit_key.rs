use super::*;

impl PtySubmitter {
    pub(super) async fn press_safe(
        &self,
        req: &PtySubmitRequest,
        submit_key: &str,
        probe: Option<&dyn ScreenProbe>,
    ) -> Result<bool> {
        if self.is_withdrawn(req.ref_id.as_deref()) {
            return Ok(false);
        }
        if req.source == "server-compact" && req.provider == "antigravity" {
            // The trailing space dismisses slash completion. Confirm that only
            // our bare command is present before pressing the single Return.
            let Some(p) = probe else { return Ok(false) };
            let Some(lines) = p.probe(&req.pty_id).await.and_then(|r| r.lines) else {
                return Ok(false);
            };
            if input_box_text(&lines).as_deref().map(str::trim) != Some("/compact")
                || prompt_on_screen(&lines)
            {
                return Ok(false);
            }
        } else if let Some(p) = probe
            && let Some(reply) = p.probe(&req.pty_id).await
            && let Some(ref lines) = reply.lines
            && (workspace_trust_on_screen(lines)
                || (req.source != "human" && prompt_on_screen(lines)))
        {
            return Ok(false);
        }
        self.pty
            .write_for_stream(&req.pty_id, req.stream_id.as_deref(), submit_key)
            .await?;
        Ok(true)
    }
}
