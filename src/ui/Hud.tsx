import { formatClock } from './format';
import { useGameSnapshot } from './useGameSnapshot';

/** Clock at the top right and score at the bottom left, over the canvas. */
export function Hud() {
  const snapshot = useGameSnapshot();
  if (snapshot === null) return null;
  return (
    <div className="hud">
      <span className="hud-clock" data-testid="clock">
        {formatClock(snapshot.durationMs - snapshot.elapsedMs)}
      </span>
      <span className="hud-score">{snapshot.score}</span>
    </div>
  );
}
