import { describe, expect, test } from 'vitest';
import { findStationInRange } from './interaction';

describe('findStationInRange', () => {
  const rects = [
    { id: 'a', x: 0, y: 0, w: 32, h: 32 },
    { id: 'b', x: 100, y: 0, w: 32, h: 32 },
  ];

  test('returns the station within range', () => {
    expect(findStationInRange({ x: 40, y: 16 }, rects, 12)).toBe('a');
    expect(findStationInRange({ x: 90, y: 16 }, rects, 12)).toBe('b');
  });

  test('returns null when nothing is in range', () => {
    expect(findStationInRange({ x: 66, y: 16 }, rects, 12)).toBeNull();
  });

  test('picks the nearest when two stations are in range', () => {
    const close = [
      { id: 'a', x: 0, y: 0, w: 32, h: 32 },
      { id: 'c', x: 40, y: 0, w: 32, h: 32 },
    ];
    expect(findStationInRange({ x: 35, y: 16 }, close, 12)).toBe('a');
    expect(findStationInRange({ x: 37, y: 16 }, close, 12)).toBe('c');
  });
});
