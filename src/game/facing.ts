export type Facing = 'down' | 'right' | 'up' | 'left';

// The MetroCity sheets: one row of 6 walking frames per direction, in this order.
const DIRECTIONS: Facing[] = ['down', 'right', 'up', 'left'];
const WALK_FRAMES = 6;
const WALK_FRAME_MS = 100;

/** Where the dev looks: the way they walk (sideways on diagonals), or the last way while standing still. */
export function facingFrom(dx: number, dy: number, last: Facing): Facing {
  if (dx !== 0) return dx > 0 ? 'right' : 'left';
  if (dy !== 0) return dy > 0 ? 'down' : 'up';
  return last;
}

/** The sheet frame to show: the walk cycle of the direction, or its first frame (standing) when still. */
export function walkFrame(facing: Facing, moving: boolean, elapsedMs: number): number {
  const step = moving ? Math.floor(elapsedMs / WALK_FRAME_MS) % WALK_FRAMES : 0;
  return DIRECTIONS.indexOf(facing) * WALK_FRAMES + step;
}
