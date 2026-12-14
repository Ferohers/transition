/**
 * Browser file-picker, download trigger, and base64 upload helpers extracted from cth-web.js.
 */

export function arrayBufferToBase64(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function triggerDownload(filename, text) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 200);
}

export function pickLocalFiles({ accept = '*/*', multiple = false, directory = false, readAs = 'text', maxBytes = Infinity } = {}) {
  return new Promise((resolve) => {
    const input = document.createElement('input');
    input.type = 'file';
    if (accept && accept !== '*/*') input.accept = accept;
    input.multiple = !!multiple;
    if (directory) {
      input.webkitdirectory = true;
      input.setAttribute('webkitdirectory', '');
    }
    input.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;';
    let settled = false;
    let changeStarted = false;
    let focusTimer = null;
    const finish = (val) => {
      if (settled) return;
      settled = true;
      if (focusTimer) {
        clearTimeout(focusTimer);
        focusTimer = null;
      }
      window.removeEventListener('focus', onFocus);
      input.remove();
      resolve(val);
    };
    const onFocus = () => {
      if (changeStarted) return;
      if (focusTimer) clearTimeout(focusTimer);
      focusTimer = setTimeout(() => {
        if (!changeStarted) finish(null);
      }, 1000);
    };
    input.addEventListener('cancel', () => finish(null));
    input.addEventListener('change', async () => {
      changeStarted = true;
      if (focusTimer) {
        clearTimeout(focusTimer);
        focusTimer = null;
      }
      try {
        const list = Array.from(input.files || []);
        if (!list.length) return finish(null);
        const out = [];
        for (const f of list) {
          const name = f.webkitRelativePath || f.name;
          if (f.size > maxBytes) {
            out.push({ name, size: f.size });
          } else if (readAs === 'text') {
            out.push({ name, size: f.size, text: await f.text() });
          } else {
            const buf = new Uint8Array(await f.arrayBuffer());
            out.push({ name, size: f.size, base64: arrayBufferToBase64(buf) });
          }
        }
        finish(out);
      } catch {
        finish(null);
      }
    });
    window.addEventListener('focus', onFocus, { once: true });
    document.body.appendChild(input);
    input.click();
  });
}

export async function uploadRawBytes(req, name, bytes, scope = 'drops') {
  try {
    const base64 = arrayBufferToBase64(bytes);
    const res = await req('/api/v1/fs/upload', {
      method: 'POST',
      body: JSON.stringify({ name, base64, scope }),
    });
    if (!res?.ok || !res.path) return res || { ok: false, error: 'upload failed' };
    return {
      ...res,
      file: { path: res.path, name: name || res.name || 'attachment' },
    };
  } catch (e) {
    return { ok: false, error: String(e) };
  }
}
