import type { StationType } from '../core/types';

// Pixel Office (CREDITS.md) is not a grid: each sprite is cut from its sheet as [x, y, width, height] in px.
export const OFFICE_FRAMES = {
  deskSmall: [85, 47, 26, 16],
  deskBig: [115, 47, 40, 16],
  whiteDesk: [84, 70, 26, 20],
  screen: [59, 96, 26, 21],
  computer: [233, 106, 15, 19],
  fridge: [184, 126, 24, 31],
  mug: [169, 95, 8, 7],
  binderRed: [211, 119, 11, 8],
  binderBlue: [211, 129, 11, 8],
  flagUK: [193, 94, 12, 9],
  sofaOrange: [120, 121, 33, 16],
  plant: [170, 65, 14, 19],
  chairBlue: [45, 41, 11, 22],
} satisfies Record<string, [number, number, number, number]>;

/** The sprites that draw each station, back to front, at (x, y) px from its top-left corner. */
export const STATION_ART: Record<StationType, Array<{ frame: keyof typeof OFFICE_FRAMES; x: number; y: number }>> = {
  notebook: [
    { frame: 'computer', x: 16, y: 0 },
    { frame: 'deskBig', x: 4, y: 16 },
    { frame: 'mug', x: 34, y: 11 },
  ],
  agent: [
    { frame: 'screen', x: 3, y: 0 },
    { frame: 'deskSmall', x: 3, y: 16 },
  ],
  coffee: [{ frame: 'fridge', x: 4, y: 1 }],
  study: [
    { frame: 'deskBig', x: 4, y: 16 },
    { frame: 'binderRed', x: 9, y: 10 },
    { frame: 'binderBlue', x: 10, y: 5 },
    { frame: 'flagUK', x: 28, y: 9 },
  ],
  interview: [
    { frame: 'sofaOrange', x: 2, y: 16 },
    { frame: 'plant', x: 34, y: 13 },
  ],
  linkedin: [
    { frame: 'computer', x: 17, y: 0 },
    { frame: 'whiteDesk', x: 11, y: 12 },
    { frame: 'chairBlue', x: 37, y: 10 },
  ],
  counter: [{ frame: 'deskSmall', x: 3, y: 0 }],
};
