import { useState } from 'react';
import { EventBus } from './game/EventBus';
import { GameEvents } from './game/events';
import { PhaserGame } from './PhaserGame';
import { Hud } from './ui/Hud';
import { StartScreen } from './ui/StartScreen';

export function App() {
  const [screen, setScreen] = useState<'start' | 'playing'>('start');

  const play = () => {
    EventBus.emit(GameEvents.StartRound);
    setScreen('playing');
  };

  return (
    <>
      <PhaserGame />
      {screen === 'start' && <StartScreen onPlay={play} />}
      {screen === 'playing' && <Hud />}
    </>
  );
}
