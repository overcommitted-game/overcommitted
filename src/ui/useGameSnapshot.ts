import { useEffect, useState } from 'react';
import type { GameSnapshot } from '../core/types';
import { EventBus } from '../game/EventBus';
import { GameEvents } from '../game/events';

/** The latest snapshot the scene sent, or null before the first one. */
export function useGameSnapshot(): GameSnapshot | null {
  const [snapshot, setSnapshot] = useState<GameSnapshot | null>(null);
  useEffect(() => {
    EventBus.on(GameEvents.HudUpdate, setSnapshot);
    // Without this, every mount (StrictMode mounts twice, every round remounts the HUD) leaves a listener behind.
    return () => {
      EventBus.off(GameEvents.HudUpdate, setSnapshot);
    };
  }, []);
  return snapshot;
}
