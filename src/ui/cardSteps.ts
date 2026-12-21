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
