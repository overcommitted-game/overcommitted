import { expect, test } from 'vitest';
import { facingFrom, walkFrame } from './facing';

test('faces the way the dev walks', () => {
  expect(facingFrom(0, 1, 'up')).toBe('down');
  expect(facingFrom(0, -1, 'down')).toBe('up');
  expect(facingFrom(1, 0, 'up')).toBe('right');
  expect(facingFrom(-1, 0, 'up')).toBe('left');
});

test('faces sideways when walking diagonally', () => {
  expect(facingFrom(1, 1, 'up')).toBe('right');
  expect(facingFrom(-1, -1, 'down')).toBe('left');
});

test('keeps facing the last way when standing still', () => {
  expect(facingFrom(0, 0, 'left')).toBe('left');
});

test('stands on the first frame of its direction', () => {
  expect(walkFrame('down', false, 1234)).toBe(0);
  expect(walkFrame('up', false, 1234)).toBe(12);
});

test('cycles through the six walking frames of its direction', () => {
  expect([0, 100, 599, 600].map((ms) => walkFrame('right', true, ms))).toEqual([6, 7, 11, 6]);
  expect(walkFrame('left', true, 250)).toBe(20);
});
