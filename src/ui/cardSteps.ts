import type { Recipe } from '../core/types';
import { ICONS } from '../data/icons';

/** The recipe as a card draws it: one icon per step, and how far along the task is. */
export function cardSteps(recipe: Recipe, stepIndex: number): Array<{ icon: string; done: boolean; current: boolean }> {
  return recipe.steps.map((step, i) => ({
    icon: step.kind === 'agent' ? ICONS.agent : ICONS[step.station],
    done: i < stepIndex,
    current: i === stepIndex,
  }));
}

/** Under a quarter of the time left: the card's bar changes color and blinks. */
export function isRunningOut(task: { remainingMs: number; timeLimitMs: number }): boolean {
  return task.remainingMs < task.timeLimitMs * 0.25;
}
