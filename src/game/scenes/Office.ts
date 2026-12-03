import { Input, Scene, type GameObjects } from 'phaser';
import { createRound, type Round } from '../../core/round';
import type { StationType } from '../../core/types';
import { BALANCE } from '../../data/balance';
import { ICONS } from '../../data/icons';
import { RECIPES } from '../../data/recipes';
import { TEXTS } from '../../data/texts';
import { EventBus } from '../EventBus';
import { findStationInRange } from '../interaction';
import { HUD_ROWS, INTERACT_RANGE_PX, PLAYER_SPAWN, STATION_LAYOUT, STATIONS, TILE, WORLD_TILES } from '../layout';
import { createPlayer } from '../player';
import { createStationViews } from '../stationViews';

// Placeholder colors until the art arrives (T13).
const STATION_COLORS: Record<StationType, number> = {
  notebook: 0x4a90d9,
  agent: 0x9b59b6,
  coffee: 0x8b5a2b,
  study: 0x27ae60,
  interview: 0xe67e22,
  linkedin: 0x0a66c2,
  counter: 0x95a5a6,
};

export class Office extends Scene {
  private round: Round | null = null;
  private player: ReturnType<typeof createPlayer> | null = null;
  private views: ReturnType<typeof createStationViews> | null = null;
  private stations: Array<{ id: string; x: number; y: number; w: number; h: number; view: GameObjects.Rectangle }> = [];

  constructor() {
    super('Office');
  }

  create(): void {
    // The floor is the only walkable area: the border and the HUD rows are wall.
    const floor = {
      x: TILE,
      y: HUD_ROWS * TILE,
      w: (WORLD_TILES.w - 2) * TILE,
      h: (WORLD_TILES.h - HUD_ROWS - 1) * TILE,
    };
    this.add.rectangle(floor.x, floor.y, floor.w, floor.h, 0x3b3b4f).setOrigin(0);
    this.physics.world.setBounds(floor.x, floor.y, floor.w, floor.h);

    this.stations = STATION_LAYOUT.map((s) => {
      const [x, y, w, h] = [s.x * TILE, s.y * TILE, s.w * TILE, s.h * TILE];
      const view = this.add.rectangle(x, y, w, h, STATION_COLORS[s.type]).setOrigin(0).setStrokeStyle(2, 0xffffff);
      view.isStroked = false;
      this.physics.add.existing(view, true);
      this.add
        .text(x + w / 2, y + h / 2, TEXTS.stations[s.type], { fontFamily: 'monospace', fontSize: '8px', color: '#ffffff' })
        .setOrigin(0.5);
      return { id: s.id, x, y, w, h, view };
    });
    this.views = createStationViews(this, this.stations);

    this.player = createPlayer(this, (PLAYER_SPAWN.x + 0.5) * TILE, (PLAYER_SPAWN.y + 0.5) * TILE);
    this.physics.add.collider(
      this.player.sprite,
      this.stations.map((s) => s.view),
    );
    // Arrows are for emergencies (T9): neither they nor space may scroll the page.
    this.input.keyboard?.addCapture('UP,DOWN,LEFT,RIGHT,SPACE');

    EventBus.emit('current-scene-ready', this);
    this.startRound(); // until the start screen exists (T10)
  }

  /** A fresh round, with the dev back at the spawn. */
  startRound(): void {
    this.round = createRound({ balance: BALANCE, recipes: RECIPES, stations: STATIONS, rng: Math.random });
    this.player?.respawn();
  }

  override update(_time: number, delta: number): void {
    const { round, player, views } = this;
    if (player === null || views === null) return;
    player.move(round === null ? 1 : round.snapshot().speedMultiplier);
    const stationId = findStationInRange(player.sprite, this.stations, INTERACT_RANGE_PX);
    for (const s of this.stations) s.view.isStroked = s.id === stationId;
    // Without a round, E does nothing.
    if (round === null) return;

    // shortcut: a tap shorter than one frame is lost (Phaser clears JustDown on key up); listen to the key's 'down' event if taps go missing.
    if (stationId !== null && Input.Keyboard.JustDown(player.action)) round.interact(stationId);
    if (stationId !== null && player.action.isDown) round.work(stationId, delta);
    round.update(delta);

    const snapshot = round.snapshot();
    views.render(snapshot);
    player.render(snapshot.held === null ? null : ICONS[snapshot.held.type], snapshot.speedMultiplier > 1);
  }
}
