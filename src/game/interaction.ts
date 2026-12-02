/** The station whose rectangle is closest to `p`, if that distance is at most `rangePx` (all in pixels). */
export function findStationInRange(
  p: { x: number; y: number },
  rects: Array<{ id: string; x: number; y: number; w: number; h: number }>,
  rangePx: number,
): string | null {
  let nearest: string | null = null;
  let best = rangePx;
  for (const r of rects) {
    const dx = Math.max(r.x - p.x, 0, p.x - (r.x + r.w));
    const dy = Math.max(r.y - p.y, 0, p.y - (r.y + r.h));
    const distance = Math.hypot(dx, dy);
    if (distance <= best) {
      nearest = r.id;
      best = distance;
    }
  }
  return nearest;
}
