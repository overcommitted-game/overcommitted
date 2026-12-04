import { useEffect, useState } from 'react';
import type { RoundSummary } from './core/types';
import { TEXTS } from './data/texts';
import { EventBus } from './game/EventBus';
import { GameEvents } from './game/events';
import { PhaserGame } from './PhaserGame';
import { Hud } from './ui/Hud';
import { StartScreen } from './ui/StartScreen';

export function App() {
  const [screen, setScreen] = useState<'start' | 'playing' | 'results'>('start');
  const [lastSummary, setLastSummary] = useState<RoundSummary | null>(null);

  useEffect(() => {
    const onEnded = (summary: RoundSummary) => {
      setLastSummary(summary);
      setScreen('results');
    };
    EventBus.on(GameEvents.RoundEnded, onEnded);
    return () => {
      EventBus.off(GameEvents.RoundEnded, onEnded);
    };
  }, []);

  const play = () => {
    EventBus.emit(GameEvents.StartRound);
    setScreen('playing');
  };

  return (
    <>
      <PhaserGame />
      {screen === 'start' && <StartScreen onPlay={play} />}
      {screen === 'playing' && <Hud />}
      {/* Placeholder until the real results screen (T12). */}
      {screen === 'results' && lastSummary !== null && (
        <div className="screen">
          <h1>{TEXTS.results.title}</h1>
          <p>{lastSummary.score}</p>
          <button type="button" onClick={play}>
            {TEXTS.replayButton}
          </button>
        </div>
      )}
    </>
  );
}
