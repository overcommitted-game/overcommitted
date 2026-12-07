import { useEffect, useState } from 'react';
import type { RoundSummary } from './core/types';
import { EventBus } from './game/EventBus';
import { GameEvents } from './game/events';
import { PhaserGame } from './PhaserGame';
import { loadBest, saveBest } from './ui/bestScore';
import { Hud } from './ui/Hud';
import { ResultsScreen } from './ui/ResultsScreen';
import { StartScreen } from './ui/StartScreen';

export function App() {
  const [screen, setScreen] = useState<'start' | 'playing' | 'results'>('start');
  const [results, setResults] = useState<{ summary: RoundSummary; best: number; newRecord: boolean } | null>(null);

  useEffect(() => {
    // Saved here, once per round end: in a render or an effect StrictMode would save twice,
    // and the second call would say it was not a record.
    const onEnded = (summary: RoundSummary) => {
      // Not read back after saving: with blocked storage, the best is still at least this round's score.
      const best = Math.max(loadBest(), summary.score);
      setResults({ summary, best, newRecord: saveBest(summary.score) });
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
      {screen === 'results' && results !== null && <ResultsScreen {...results} onReplay={play} />}
    </>
  );
}
