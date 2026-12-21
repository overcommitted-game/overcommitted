import { expect, test } from 'vitest';
import { ICONS } from '../data/icons';
import { RECIPES } from '../data/recipes';
import { cardSteps } from './cardSteps';

test('cardSteps marks done and current steps', () => {
  const steps = cardSteps(RECIPES.clientBug, 1);
  expect(steps.map((s) => [s.icon, s.done, s.current])).toEqual([
    [ICONS.notebook, true, false],
    [ICONS.agent, false, true],
    [ICONS.notebook, false, false],
  ]);
});
