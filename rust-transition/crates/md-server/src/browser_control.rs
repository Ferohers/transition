//! One live shared Firefox session. The operation lock covers a command,
//! while ownership protects the page and its refs between commands.
use super::*;
use tokio::sync::Notify;

#[derive(Default)]
pub(crate) struct BrowserOwner {
    pub(crate) operator: bool,
    pub(crate) worker: Option<String>,
    pub(super) released: Arc<Notify>,
}

impl BrowserOwner {
    pub(crate) fn release(&mut self) {
        self.worker = None;
        self.operator = false;
        self.released.notify_waiters();
    }

    pub(super) fn blocked(&mut self, caller: &str, running: bool) -> Option<Value> {
        if !running {
            if self.operator || self.worker.is_some() {
                self.release();
            }
            return None;
        }
        if self.operator || self.worker.is_none() {
            return Some(
                json!({"ok":false,"code":"operator_active","error":"The operator controls the browser. Wait for Save & close and open the site again."}),
            );
        }
        (self.worker.as_deref() != Some(caller)).then(|| json!({
            "ok":false,"code":"agent_active","error":"Another agent controls the browser. Continue independent work and wait for release."
        }))
    }
}

pub(super) async fn agent_browse(
    State(state): State<AppState>,
    Extension(operation): Extension<Operation>,
    headers: HeaderMap,
    Json(req): Json<AgentBrowseReq>,
) -> Json<Value> {
    let Some(token) = crate::routes_integrations::extract_broker_token(&headers) else {
        return Json(json!({ "ok": false, "error": "Missing agent credential." }));
    };
    let Some(caller) = state
        .broker
        .lock()
        .validate_token(token)
        .map(|cap| cap.worker_id.clone())
    else {
        return Json(json!({ "ok": false, "error": "Invalid agent credential." }));
    };
    if !md_core::repo_fs::is_safe_id(&caller) {
        return Json(json!({ "ok": false, "error": "Invalid agent ID." }));
    }
    let config = state.config.lock().read();
    if !enabled(&config, &caller) {
        return Json(
            json!({ "ok": false, "error": "Managed browser access is off for this agent." }),
        );
    }
    let Some(floor) = state.harness_home() else {
        return Json(json!({ "ok": false, "error": "No active Office workspace." }));
    };
    let persistent = crate::browser_manage::is_persistent_shared(&config);
    let assigned_project = state.hooks.agent_project(&caller);
    if let Err(error) = validate_args(&req.args) {
        return Json(json!({"ok":false,"error":error.to_string()}));
    }
    let session = operator_session(&state.data_dir);
    let running = || session_is_running(&state.data_dir, &session);
    let action = req.args.first().map(String::as_str);
    let mut shared = if persistent {
        let mut owner = operation.lock().await;
        if let Some(reason) = owner.blocked(&caller, running()) {
            if action != Some("open") {
                return Json(reason);
            }
            // Subscribe under the same lock as release. Do not replay a click,
            // close or page-relative read against a different session.
            let released = owner.released.clone().notified_owned();
            drop(owner);
            let _ = tokio::time::timeout(Duration::from_secs(5), released).await;
            owner = operation.lock().await;
            if let Some(reason) = owner.blocked(&caller, running()) {
                return Json(reason);
            }
        }
        Some(owner)
    } else {
        None
    };

    let config = state.config.lock().read();
    if !enabled(&config, &caller)
        || crate::browser_manage::is_persistent_shared(&config) != persistent
        || state.harness_home().as_ref() != Some(&floor)
        || state.hooks.agent_project(&caller) != assigned_project
        || state
            .broker
            .lock()
            .validate_token(token)
            .is_none_or(|cap| cap.worker_id != caller)
    {
        return Json(
            json!({"ok":false,"code":"browser_access_changed","error":"Browser access changed. Check the current assignment and permissions."}),
        );
    }
    if let Some(owner) = &mut shared {
        if !running() && !matches!(action, Some("open" | "close")) {
            return Json(
                json!({"ok":false,"code":"browser_closed","error":"The browser closed. Open the site and take a fresh snapshot."}),
            );
        }
        owner.worker = Some(caller.clone());
    }
    let canon_floor = fs::canonicalize(&floor).unwrap_or_else(|_| floor.clone());
    let cwd = req
        .cwd
        .as_deref()
        .map(PathBuf::from)
        .and_then(|p| fs::canonicalize(&p).ok())
        .filter(|p| assigned_project.as_ref().is_some_and(|root| p.starts_with(root)))
        .or_else(|| assigned_project.clone())
        .unwrap_or_else(|| canon_floor.clone());
    let policy = BrowseSessionPolicy {
        floor,
        assignment: assigned_project,
        persistent_shared: persistent,
        expire_days: crate::browser_manage::state_expire_days(&config),
        smoke_loopback_port: None,
    };
    let result = execute_agent_browse(
        &state.data_dir,
        &caller,
        &cwd,
        req.args,
        policy,
    )
    .await;
    if let Some(owner) = &mut shared
        && !running()
    {
        owner.release();
    }
    match result {
        Ok(output) => Json(json!({ "ok": true, "output": output })),
        Err(error) => Json(json!({ "ok": false, "error": error.to_string() })),
    }
}
