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
