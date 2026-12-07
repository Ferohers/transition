import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync(new URL('../assets/index--nBMM_aP.js', import.meta.url), 'utf8');
const start = bundle.indexOf('\nfunction ComposerVoiceButton(');
const end = bundle.indexOf('\nconst STATE_VIEW', start);
const modesStart = bundle.indexOf('\nconst VOICE_MODE_INFO');
const modesEnd = bundle.indexOf('\n};', modesStart) + 3;
assert.ok(start >= 0 && end > start && modesStart >= 0 && modesEnd > modesStart);

test('composer voice button renders and remains actionable while connecting', () => {
  const element = (tag, props) => ({ tag, ...props });
  for (const [status, voiceMode] of [
    ['off', 'off'],
    ['connecting', 'full'],
    ['listening', 'listen'],
    ['listening', 'speak'],
  ]) {
    let cycles = 0;
    const button = runInNewContext(`
      ${bundle.slice(modesStart, modesEnd)}
      ${bundle.slice(start, end)}
      ComposerVoiceButton()
    `, {
      useStore: select => select({ hasOpenAiKey: true }),
      useRealtimeMichael: () => ({ status, voiceMode, cycleVoiceMode: () => { cycles++; } }),
      reactExports: { useEffect() {} },
      jsxRuntimeExports: { jsx: element, jsxs: element },
      notifyVoiceMode() {},
    });
    assert.equal(button.tag, 'button');
    assert.equal(button['data-composer-voice-mode'], voiceMode);
    assert.ok(!button.disabled);
    button.onClick();
    assert.equal(cycles, 1);
  }
});
