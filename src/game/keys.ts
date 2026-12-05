import type { Arrow } from '../core/types';

const ARROWS: Record<string, Arrow> = { ArrowUp: 'up', ArrowRight: 'right', ArrowDown: 'down', ArrowLeft: 'left' };

/** What one keydown means to the game: a tap of space, an arrow, or nothing. A held key repeats its keydown: ignored. */
export function keyInput(event: { code: string; repeat: boolean }): 'tap' | Arrow | null {
  if (event.repeat) return null;
  if (event.code === 'Space') return 'tap';
  return ARROWS[event.code] ?? null;
}
