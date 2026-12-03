import type { Arrow, ItemType, StationType } from '../core/types';

// Placeholder emojis until the art pack lands (T14).
export const ICONS: Record<StationType | ItemType, string> = {
  notebook: '💻',
  agent: '🤖',
  coffee: '☕',
  study: '📚',
  interview: '🎤',
  linkedin: '💼',
  counter: '🪑',
  prompt: '📝',
  pr: '🔀',
  englishNotes: '🇬🇧',
  frameworkNotes: '📖',
};

export const ARROW_ICONS: Record<Arrow, string> = { up: '↑', right: '→', down: '↓', left: '←' };
