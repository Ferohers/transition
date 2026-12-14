/**
 * Browser OS notification & alert-tone controller extracted from cth-web.js.
 * Keeps Electron-era notification UI out of the HTTP/WS transport shim.
 */

export function navigateToBlocker(blocker) {
  try {
    if (blocker?.resolve?.type === 'sign-in') {
      window.dispatchEvent(new CustomEvent('cth:pro-navigate', { detail: { screen: 'capabilities' } }));
      return;
    }
    window.dispatchEvent(new CustomEvent('cth:open-askme'));
  } catch {}
}

export function createNotificationController({ resolveAgentName, backupPausedIds }) {
  let enabled = false;
  let lastBeepAt = 0;

  function refreshSetting(cfg) {
    if (cfg && typeof cfg.notifications === 'boolean') {
      enabled = cfg.notifications;
      if (enabled && typeof Notification !== 'undefined' && Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
      }
    }
  }

  function playAlertTone() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const now = Date.now();
      if (now - lastBeepAt < 1200) return;
      lastBeepAt = now;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.19);
      setTimeout(() => ctx.close().catch(() => {}), 250);
    } catch {}
  }

  async function dispatch(channel, payload) {
    if (!enabled || !payload) return;
    let title = null;
    let body = '';
    if (channel === 'hive:message' && (payload.to === 'human' || payload.needsHuman)) {
      const who = await resolveAgentName(payload.from, payload.fromName);
      title = `Message from ${who || 'agent'}`;
      body = payload.subject || payload.body || 'Needs your input';
    } else if (channel === 'provider:freeMessagesExhausted') {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `Out of free messages (${who || 'agent'})`;
      body = payload.resetAt ? `They reset at ${payload.resetAt}.` : 'Open the app to see the reset time.';
    } else if (channel === 'control:toolApprovalPending') {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `Tool approval needed (${who || 'agent'})`;
      body = 'Review the waiting call in Tool controls.';
    } else if (channel === 'control:approvalRequest') {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `Tool blocked (${who || 'agent'})`;
      body = payload.reason || payload.tool || 'Tool execution was blocked';
    } else if (channel === 'control:breakerState' && (payload.level === 'constrained' || payload.level === 'stopped')) {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `Circuit breaker ${payload.level}: ${who || 'agent'}`;
      body = payload.reason || 'Agent paused by circuit breaker';
    } else if (channel === 'hive:hookEvent' && payload.event === 'Notification') {
      const msg = String(payload.message || '').toLowerCase();
      if (msg.includes('permission') || msg.includes('approve') || msg.includes('confirm') || msg.includes('needs your')) {
        const who = await resolveAgentName(payload.agentId, payload.agentName);
        title = `${who || 'Agent'} needs input`;
        body = String(payload.message || '');
      }
    } else if (channel === 'hive:agentExited' && !backupPausedIds.has(String(payload.agentId || '')) && (payload.exitCode !== 0 || String(payload.agentId || '').startsWith('worker-'))) {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `${who || 'Agent'} finished (exit ${payload.exitCode ?? 0})`;
      body = payload.exitCode === 0 ? 'Task completed' : 'Exited with non-zero status';
    } else if (channel === 'diagnostics:blocker') {
      const who = payload.agentId ? await resolveAgentName(payload.agentId, payload.agentName) : '';
      title = `Waiting for you: ${payload.title || who || 'a task'}`;
      body = payload.detail || payload.resumesWhen || 'Open the app to resolve it.';
    } else if (channel === 'triggers:inbound' && payload.pending) {
      title = 'Webhook trigger awaiting approval';
      body = payload.title || payload.endpointId || 'Review pending webhook';
    }
    if (!title) return;
    playAlertTone();
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        const n = new Notification(title, {
          body: String(body).slice(0, 180),
          tag: `${channel}:${payload.agentId || payload.from || payload.id || ''}`,
        });
        n.onclick = () => {
          try {
            window.focus();
            if (channel === 'diagnostics:blocker') navigateToBlocker(payload);
            n.close();
          } catch {}
        };
      } catch {}
    }
  }

  return { refreshSetting, dispatch };
}
