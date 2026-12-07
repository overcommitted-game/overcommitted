import { afterEach, expect, test, vi } from 'vitest';
import { loadBest, saveBest } from './bestScore';

// Vitest runs in Node, which has no localStorage: each test brings its own.
function memoryStorage() {
  const items = new Map<string, string>();
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => {
      items.set(key, value);
    },
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test('saveBest keeps only a higher score and says when it is a new record', () => {
  vi.stubGlobal('localStorage', memoryStorage());
  expect(loadBest()).toBe(0);
  expect(saveBest(100)).toBe(true);
  expect(loadBest()).toBe(100);
  expect([saveBest(50), saveBest(100)]).toEqual([false, false]);
  expect(loadBest()).toBe(100);
  expect(saveBest(120)).toBe(true);
  expect(loadBest()).toBe(120);
});

test('loadBest ignores a saved value that is not a score', () => {
  const storage = memoryStorage();
  vi.stubGlobal('localStorage', storage);
  for (const junk of ['abc', '-5', 'Infinity', '']) {
    storage.setItem('overcommitted.best', junk);
    expect(loadBest()).toBe(0);
  }
});

test('blocked storage neither breaks the game nor counts as a record', () => {
  const blocked = () => {
    throw new DOMException('The operation is insecure.', 'SecurityError');
  };
  vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked });
  expect(loadBest()).toBe(0);
  expect(saveBest(100)).toBe(false);
});
