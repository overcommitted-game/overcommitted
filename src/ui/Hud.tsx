import { formatClock } from './format';
import { TaskCards } from './TaskCards';
import { useGameSnapshot } from './useGameSnapshot';

/** Task cards at the top left, clock at the top right and score at the bottom left, over the canvas. */
export function Hud() {
  const snapshot = useGameSnapshot();
  if (snapshot === null) return null;
  return (
    <div className="hud">
      <TaskCards tasks={snapshot.tasks} />
      <span className="hud-clock" data-testid="clock">
        {formatClock(snapshot.durationMs - snapshot.elapsedMs)}
      </span>
      <span className="hud-score">{snapshot.score}</span>
    </div>
  );
}
