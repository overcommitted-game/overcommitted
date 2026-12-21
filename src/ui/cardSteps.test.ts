import { expect, test } from 'vitest';
import { ICONS } from '../data/icons';
import { RECIPES } from '../data/recipes';
import { cardSteps, isRunningOut } from './cardSteps';

test('cardSteps marks done and current steps', () => {
  const steps = cardSteps(RECIPES.clientBug, 1);
  expect(steps.map((s) => [s.icon, s.done, s.current])).toEqual([
    [ICONS.notebook, true, false],
    [ICONS.agent, false, true],
    [ICONS.notebook, false, false],
  ]);
});

test('a task is running out below 25% of its time', () => {
  expect([10001, 10000, 9999].map((remainingMs) => isRunningOut({ remainingMs, timeLimitMs: 40000 }))).toEqual([false, false, true]);
});
