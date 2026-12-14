/**
 * Standing goal & response-style wrapping helpers for non-hook-aware agents.
 * Extracted from legacy web bundle for zero-dependency modularity & unit testing.
 */

import { RESPONSE_STYLE_TAG, renderResponseStyle } from './receiver-routing.js';

export function createStandingContextHelpers({ inferAgentProvider, providerPreset, bridgeOf }) {
  function usesHookStandingGoal(agent) {
    const provider = inferAgentProvider(agent.command, agent.provider);
    const preset = providerPreset(provider);
    if (preset.hiveAware) return true;
    return bridgeOf(provider)?.kind === 'hooks';
  }

  function withStandingGoal(agent, text) {
    const goal = agent.goal?.trim();
    if (!goal || usesHookStandingGoal(agent)) return text;
    if (text.includes('<goal>')) return text;
    return `<goal>\n${goal}\n</goal>\n\n${text}`;
  }

  function withResponseStyle(agent, text, style) {
    if (usesHookStandingGoal(agent)) return text;
    if (text.includes(`<${RESPONSE_STYLE_TAG}>`)) return text;
    return `${renderResponseStyle(style)}\n\n${text}`;
  }

  function withStandingContext(agent, text, style) {
    if (inferAgentProvider(agent.command, agent.provider) === 'custom') return text;
    return withResponseStyle(agent, withStandingGoal(agent, text), style);
  }

  return {
    usesHookStandingGoal,
    withStandingGoal,
    withResponseStyle,
    withStandingContext,
  };
}
