import { expect, test } from 'vitest';
import { formatClock } from './format';

test('formatClock rounds seconds up', () => {
  expect([300000, 60000, 59001, 59000, 999, 0].map(formatClock)).toEqual(['5:00', '1:00', '1:00', '0:59', '0:01', '0:00']);
});
