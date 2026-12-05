import { expect, test } from 'vitest';
import { keyInput } from './keys';

test('reads space as a tap and the arrow keys as arrows', () => {
  expect(keyInput({ code: 'Space', repeat: false })).toBe('tap');
  expect(keyInput({ code: 'ArrowUp', repeat: false })).toBe('up');
  expect(keyInput({ code: 'ArrowRight', repeat: false })).toBe('right');
  expect(keyInput({ code: 'ArrowDown', repeat: false })).toBe('down');
  expect(keyInput({ code: 'ArrowLeft', repeat: false })).toBe('left');
});

test('ignores a key held down (the browser repeats its keydown) and keys the game does not use', () => {
  expect(keyInput({ code: 'ArrowUp', repeat: true })).toBeNull();
  expect(keyInput({ code: 'Space', repeat: true })).toBeNull();
  expect(keyInput({ code: 'KeyW', repeat: false })).toBeNull();
  expect(keyInput({ code: 'KeyE', repeat: false })).toBeNull();
});
