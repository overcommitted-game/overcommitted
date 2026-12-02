import type { Station } from '../core/types';

// The office map, measured in tiles.
export const TILE = 16; // px
export const WORLD_TILES = { w: 40, h: 22 };
export const HUD_ROWS = 6; // the top rows are wall, so the task cards never cover a station
export const PLAYER_SPAWN = { x: 20, y: 14 };
export const INTERACT_RANGE_PX = 12;

export const STATION_LAYOUT: Array<Station & { x: number; y: number; w: number; h: number }> = [
  { id: 'coffee-1', type: 'coffee', x: 3, y: 8, w: 2, h: 2 },
  { id: 'study-1', type: 'study', x: 16, y: 8, w: 3, h: 2 },
  { id: 'interview-1', type: 'interview', x: 31, y: 8, w: 3, h: 2 },
  { id: 'counter-1', type: 'counter', x: 9, y: 13, w: 2, h: 1 },
  { id: 'counter-2', type: 'counter', x: 20, y: 11, w: 2, h: 1 },
  { id: 'counter-3', type: 'counter', x: 29, y: 13, w: 2, h: 1 },
  { id: 'notebook-1', type: 'notebook', x: 3, y: 18, w: 3, h: 2 },
  { id: 'agent-1', type: 'agent', x: 13, y: 18, w: 2, h: 2 },
  { id: 'agent-2', type: 'agent', x: 17, y: 18, w: 2, h: 2 },
  { id: 'agent-3', type: 'agent', x: 21, y: 18, w: 2, h: 2 },
  { id: 'linkedin-1', type: 'linkedin', x: 31, y: 18, w: 3, h: 2 },
];

// What the core needs to create a round (T8).
export const STATIONS: Station[] = STATION_LAYOUT.map(({ id, type }) => ({ id, type }));
