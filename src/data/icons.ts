import type { Arrow, ItemType, StationType } from '../core/types';

// 1-bit Pixel Icons (CREDITS.md), 16×16 px: the cards draw them with <img>, and the world uses each path
// as its texture key. A table is never a step of a recipe, so it has no icon.
export const ICONS: Record<Exclude<StationType, 'counter'> | ItemType, string> = {
  notebook: 'assets/icons/laptop.png',
  agent: 'assets/icons/robot.png',
  coffee: 'assets/icons/coffee.png',
  study: 'assets/icons/books.png',
  interview: 'assets/icons/microphone.png',
  linkedin: 'assets/icons/briefcase.png',
  prompt: 'assets/icons/note.png',
  pr: 'assets/icons/clipboard.png',
  englishNotes: 'assets/icons/speech.png',
  frameworkNotes: 'assets/icons/manual.png',
};

export const ARROW_ICONS: Record<Arrow, string> = { up: '↑', right: '→', down: '↓', left: '←' };
