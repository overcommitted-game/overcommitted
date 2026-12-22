import type { TaskView } from '../core/types';
import { RECIPES } from '../data/recipes';
import { TEXTS } from '../data/texts';
import { cardSteps, isRunningOut } from './cardSteps';

/** One card per pending task, the oldest at the left. */
export function TaskCards({ tasks }: { tasks: TaskView[] }) {
  return (
    <ul className="cards">
      {tasks.map((task, i) => (
        // Placed by index with a transform, so when a card leaves CSS slides the others over.
        <li key={task.id} className="card" style={{ transform: `translateX(${String(i * 105)}%)` }}>
          <span className="card-name">{TEXTS.tasks[task.kind]}</span>
          <div className="card-steps">
            {cardSteps(RECIPES[task.kind], task.stepIndex).map((step, n) => (
              <span key={n} className={step.done ? 'done' : step.current ? 'current' : ''}>
                <img src={step.icon} alt="" />
              </span>
            ))}
          </div>
          <div className="card-time">
            <div
              className={isRunningOut(task) ? 'running-out' : ''}
              style={{ width: `${String((task.remainingMs / task.timeLimitMs) * 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
