import { expect, test } from 'vitest';
import { ICONS } from './icons';

// A wrong path only shows as a broken image while playing, so it is checked here.
const files = Object.keys(import.meta.glob('/public/assets/icons/*.png'));

test.each(Object.entries(ICONS))('the %s icon is an image that ships with the game', (_, path) => {
  expect(files).toContain(`/public/${path}`);
});
