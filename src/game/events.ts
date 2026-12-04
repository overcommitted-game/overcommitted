/**
 * Everything Phaser and React say to each other through the EventBus. Payloads:
 * SceneReady → none, StartRound → none, HudUpdate → GameSnapshot, RoundEnded → RoundSummary.
 */
export const GameEvents = {
  SceneReady: 'current-scene-ready',
  StartRound: 'start-round',
  HudUpdate: 'hud-update',
  RoundEnded: 'round-ended',
} as const;

// The HUD does not need 60 updates per second: 10 keep the clock and the bars smooth.
export const HUD_EMIT_MS = 100;
