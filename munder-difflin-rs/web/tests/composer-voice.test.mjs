import assert from 'node:assert/strict';
import test from 'node:test';
import { createVoiceControls } from '../src/voice-controls.js';

test('composer voice button renders and remains actionable while connecting', () => {
  const element = (tag, props) => ({ tag, ...props });
  for (const [status, voiceMode] of [
    ['off', 'off'],
    ['connecting', 'full'],
    ['listening', 'listen'],
    ['listening', 'speak'],
  ]) {
    let cycles = 0;
    const { ComposerVoiceButton } = createVoiceControls({
      useStore: select => select({ hasOpenAiKey: true }),
      voice: { getSnapshot: () => ({ status, voiceMode }), cycleVoiceMode: () => { cycles++; } },
      reactExports: { useEffect() {}, useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot() },
      jsxRuntimeExports: { jsx: element, jsxs: element },
    });
    const button = ComposerVoiceButton();
    assert.equal(button.tag, 'button');
    assert.equal(button['data-composer-voice-mode'], voiceMode);
    assert.ok(!button.disabled);
    button.onClick();
    assert.equal(cycles, 1);
  }
});
