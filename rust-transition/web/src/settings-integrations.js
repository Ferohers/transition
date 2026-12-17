/**
 * Settings context-trigger persistence and inbound
 * webhook management helpers extracted from legacy frontend bundle.
 */

export function localSecret(cryptoObj = globalThis.crypto) {
  const bytes = new Uint8Array(32);
  cryptoObj.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function createNewWebhook(
  secret,
  index,
  defaultTriggerMode,
  defaultWebhookSchema,
  nowFn = () => Date.now(),
  randFn = () => Math.random(),
) {
  return {
    id: `wh-${nowFn().toString(36)}-${randFn().toString(36).slice(2, 8)}`,
    name: index === 0 ? 'inbound' : `inbound ${index + 1}`,
    secret,
    enabled: false,
    mode: defaultTriggerMode,
    schema: defaultWebhookSchema,
    createdAt: nowFn(),
    // ON for a NEW endpoint, left alone on existing endpoints so unvetted callers stay guarded.
    guardrails: true,
  };
}

/**
 * @param {{
 *   getBridge?: () => Partial<OfficeBridge>,
 *   defaultContextTrigger?: ContextTrigger,
 *   fillRule?: typeof import('./context-trigger.js').fillRule,
 *   sanitizeSwitchClear?: (partial: unknown, fallback: ContextTrigger['switchClear']) => ContextTrigger['switchClear'],
 *   defaultTriggerMode?: string,
 *   defaultWebhookSchema?: string,
 *   logger?: Pick<Console, 'warn'>
 * }} [options]
 */
export function createSettingsIntegrationsClient({
  getBridge = () => globalThis.cth,
  defaultContextTrigger,
  fillRule,
  sanitizeSwitchClear,
  defaultTriggerMode,
  defaultWebhookSchema,
  logger = console,
} = {}) {
  let contextReadFailed = false;
  let contextSaving = false;
  let contextWaiting = null;

  function contextTriggerUnread() {
    return contextReadFailed;
  }

  async function getContextTrigger() {
    try {
      const cfg = await getBridge()?.getContextTrigger?.();
      contextReadFailed = false;
      return {
        compact: fillRule(cfg?.compact, defaultContextTrigger.compact),
        clear: fillRule(cfg?.clear, defaultContextTrigger.clear),
        switchClear: sanitizeSwitchClear(cfg?.switchClear, defaultContextTrigger.switchClear),
      };
    } catch (err) {
      contextReadFailed = true;
      logger.warn(
        '[triggers] the context trigger could not be read; showing the defaults:',
        err instanceof Error ? err.message : err,
      );
      return defaultContextTrigger;
    }
  }

  function setContextTrigger(cfg) {
    if (contextReadFailed) {
      logger.warn(
        '[triggers] not saved: the context trigger was not read, so this change would overwrite the stored one',
      );
      return Promise.resolve(false);
    }
    if (contextSaving) {
      return new Promise((resolve) => {
        contextWaiting = { cfg, answer: [...(contextWaiting?.answer ?? []), resolve] };
      });
    }
    contextSaving = true;
    return Promise.resolve(getBridge()?.setContextTrigger?.(cfg))
      .then(() => true)
      .catch((err) => {
        contextReadFailed = true;
        logger.warn(
          '[triggers] the context trigger was not saved:',
          err instanceof Error ? err.message : err,
        );
        return false;
      })
      .then((saved) => {
        contextSaving = false;
        const next = contextWaiting;
        contextWaiting = null;
        if (next) {
          void setContextTrigger(next.cfg).then((s) => next.answer.forEach((a) => a(s)));
        }
        return saved;
      });
  }

  async function listWebhooks() {
    try {
      return (await getBridge()?.listWebhooks?.()) ?? null;
    } catch {
      return null;
    }
  }

  async function saveWebhooks(list) {
    try {
      return (await getBridge()?.saveWebhooks?.(list)) ?? null;
    } catch {
      return null;
    }
  }

  async function deleteWebhook(id) {
    try {
      return (await getBridge()?.deleteWebhook?.(id)) ?? null;
    } catch {
      return null;
    }
  }

  async function webhooksStatus() {
    try {
      return (await getBridge()?.webhooksStatus?.()) ?? { running: false, endpoints: [] };
    } catch {
      return { running: false, endpoints: [] };
    }
  }

  async function generateWebhookSecret() {
    try {
      const secret = await getBridge()?.generateWebhookSecret?.();
      if (secret) return secret;
    } catch {}
    return localSecret();
  }

  function newWebhook(secret, index) {
    return createNewWebhook(secret, index, defaultTriggerMode, defaultWebhookSchema);
  }

  return {
    contextTriggerUnread,
    getContextTrigger,
    setContextTrigger,
    listWebhooks,
    saveWebhooks,
    deleteWebhook,
    webhooksStatus,
    generateWebhookSecret,
    newWebhook,
  };
}
