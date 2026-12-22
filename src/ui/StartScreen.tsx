import { useLayoutEffect, useState } from 'react';
import { TEXTS } from '../data/texts';
import { EventBus } from '../game/EventBus';
import { GameEvents } from '../game/events';
import { loadBest } from './bestScore';

/** Title, controls, the best score and the play button, which waits until the Phaser scene is ready. */
export function StartScreen({ onPlay }: { onPlay: () => void }) {
  const [ready, setReady] = useState(false);
  const best = loadBest();
  // A layout effect subscribes in the same commit that starts the game, before Phaser can be ready:
  // with useEffect the scene sometimes said "ready" before anyone was listening.
  useLayoutEffect(() => {
    const onReady = () => {
      setReady(true);
    };
    EventBus.on(GameEvents.SceneReady, onReady);
    return () => {
      EventBus.off(GameEvents.SceneReady, onReady);
    };
  }, []);

  return (
    <div className="screen">
      <div className="panel">
        <h1>{TEXTS.title}</h1>
        <p>{TEXTS.tagline}</p>
        <ul>
          {TEXTS.controls.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {best > 0 && (
          <p>
            {TEXTS.results.best}: {best}
          </p>
        )}
        <button type="button" disabled={!ready} onClick={onPlay}>
          {TEXTS.startButton}
        </button>
      </div>
    </div>
  );
}
