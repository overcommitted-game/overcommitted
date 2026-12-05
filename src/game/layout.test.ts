import { expect, test } from 'vitest';
import { OFFICE_FRAMES, STATION_ART } from '../data/art';
import { HUD_ROWS, PLAYER_SPAWN, STATION_LAYOUT, TILE, WORLD_TILES } from './layout';

test("every station's art fits inside its rectangle, so what you see is what you bump into", () => {
  for (const s of STATION_LAYOUT) {
    for (const { frame, x, y } of STATION_ART[s.type]) {
      const [, , w, h] = OFFICE_FRAMES[frame];
      expect(x >= 0 && y >= 0 && x + w <= s.w * TILE && y + h <= s.h * TILE, `${s.id} / ${frame}`).toBe(true);
    }
  }
});

test('every station sits inside the walls and below the HUD rows', () => {
  for (const s of STATION_LAYOUT) {
    expect(s.x, s.id).toBeGreaterThanOrEqual(1);
    expect(s.x + s.w, s.id).toBeLessThanOrEqual(WORLD_TILES.w - 1);
    expect(s.y, s.id).toBeGreaterThanOrEqual(HUD_ROWS);
    expect(s.y + s.h, s.id).toBeLessThanOrEqual(WORLD_TILES.h - 1);
  }
});

test('no station overlaps another one or the player spawn', () => {
  const spawn = { id: 'spawn', ...PLAYER_SPAWN, w: 1, h: 1 };
  const rects = [...STATION_LAYOUT, spawn];
  for (const a of rects) {
    for (const b of rects) {
      if (a === b) continue;
      const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
      expect(overlap, `${a.id} / ${b.id}`).toBe(false);
    }
  }
});
