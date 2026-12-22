import { Scene, Scenes, type GameObjects } from 'phaser';
import { createRound, type Round } from '../../core/round';
import { OFFICE_FRAMES, STATION_ART } from '../../data/art';
import { BALANCE } from '../../data/balance';
import { ICONS } from '../../data/icons';
import { RECIPES } from '../../data/recipes';
import { TEXTS } from '../../data/texts';
import { createArrowPrompt } from '../arrowPrompt';
import { EventBus } from '../EventBus';
import { GameEvents, HUD_EMIT_MS } from '../events';
import { findStationInRange } from '../interaction';
import { HUD_ROWS, INTERACT_RANGE_PX, PLAYER_SPAWN, STATION_LAYOUT, STATIONS, TILE, WORLD_TILES } from '../layout';
import { createPlayer, loadPlayerArt } from '../player';
import { createStationViews } from '../stationViews';

export class Office extends Scene {
  private round: Round | null = null;
  private player: ReturnType<typeof createPlayer> | null = null;
  private views: ReturnType<typeof createStationViews> | null = null;
  private prompt: ReturnType<typeof createArrowPrompt> | null = null;
  private stations: Array<{ id: string; x: number; y: number; w: number; h: number; view: GameObjects.Rectangle }> = [];

  constructor() {
    super('Office');
  }

  preload(): void {
    loadPlayerArt(this);
    // The sheet's frames come from our own data, not from a JSON file next to it.
    const frames = Object.entries(OFFICE_FRAMES).map(([filename, [x, y, w, h]]) => ({ filename, frame: { x, y, w, h } }));
    this.load.atlas('office', 'assets/pixel-office/pixel-office-assets.png', { frames });
    for (const path of Object.values(ICONS)) this.load.image(path, path);
  }

  create(): void {
    // The floor is the only walkable area: the border and the HUD rows are wall.
    const floor = {
      x: TILE,
      y: HUD_ROWS * TILE,
      w: (WORLD_TILES.w - 2) * TILE,
      h: (WORLD_TILES.h - HUD_ROWS - 1) * TILE,
    };
    // Pixel Office has no floor or wall tiles: a checkered floor and the back wall, with its baseboard.
    this.add
      .grid(floor.x, floor.y, floor.w, floor.h, TILE, TILE, 0x3b3b4f)
      .setAltFillStyle(0x46465e)
      .setCellPadding(0)
      .setOrigin(0);
    this.add.rectangle(floor.x, floor.y - 2 * TILE, floor.w, 2 * TILE, 0x8a8fb0).setOrigin(0);
    this.add.rectangle(floor.x, floor.y - 3, floor.w, 3, 0x2b2b3d).setOrigin(0);
    this.physics.world.setBounds(floor.x, floor.y, floor.w, floor.h);

    this.stations = STATION_LAYOUT.map((s) => {
      const [x, y, w, h] = [s.x * TILE, s.y * TILE, s.w * TILE, s.h * TILE];
      for (const art of STATION_ART[s.type]) this.add.image(x + art.x, y + art.y, 'office', art.frame).setOrigin(0);
      // Unfilled: the rectangle is the station's collision box, and its outline shows when it is in reach.
      const view = this.add.rectangle(x, y, w, h).setOrigin(0).setStrokeStyle(1, 0xffffff);
      view.isStroked = false;
      this.physics.add.existing(view, true);
      this.add
        .text(x + w / 2, y + h + 1, TEXTS.stations[s.type], { fontFamily: 'monospace', fontSize: '8px', color: '#ffffff' })
        .setOrigin(0.5, 0);
      return { id: s.id, x, y, w, h, view };
    });
    this.views = createStationViews(this, this.stations);

    this.player = createPlayer(this, (PLAYER_SPAWN.x + 0.5) * TILE, (PLAYER_SPAWN.y + 0.5) * TILE);
    this.physics.add.collider(
      this.player.sprite,
      this.stations.map((s) => s.view),
    );
    this.prompt = createArrowPrompt(this);
    // Arrows type the emergency sequences: neither they nor space may scroll the page.
    this.input.keyboard?.addCapture('UP,DOWN,LEFT,RIGHT,SPACE');

    const startRound = () => {
      this.startRound();
    };
    EventBus.on(GameEvents.StartRound, startRound);
    // The EventBus outlives the game (StrictMode creates it twice in dev): a gone scene must stop listening.
    const stopListening = () => {
      EventBus.off(GameEvents.StartRound, startRound);
    };
    this.events.once(Scenes.Events.SHUTDOWN, stopListening);
    this.events.once(Scenes.Events.DESTROY, stopListening);
    // A scene timer: it stops by itself with the scene.
    this.time.addEvent({
      delay: HUD_EMIT_MS,
      loop: true,
      callback: () => {
        if (this.round !== null) EventBus.emit(GameEvents.HudUpdate, this.round.snapshot());
      },
    });
    EventBus.emit(GameEvents.SceneReady);
  }

  /** A fresh round, with the dev back at the spawn. */
  private startRound(): void {
    this.round = createRound({ balance: BALANCE, recipes: RECIPES, stations: STATIONS, rng: Math.random });
    this.player?.respawn();
  }

  override update(_time: number, delta: number): void {
    const { round, player, views, prompt } = this;
    if (player === null || views === null || prompt === null) return;
    player.move(round === null ? 1 : round.snapshot().speedMultiplier);
    const stationId = findStationInRange(player.feet(), this.stations, INTERACT_RANGE_PX);
    for (const s of this.stations) s.view.isStroked = s.id === stationId;
    // Taken every frame, so a tap away from a station (or before the round) is not replayed later.
    const tapped = player.takeTap();
    const arrows = player.takeArrows();
    // Without a round, the action key does nothing.
    if (round === null) return;

    if (stationId !== null && tapped) round.interact(stationId);
    if (stationId !== null && player.isActing()) round.work(stationId, delta);
    for (const arrow of arrows) {
      if (stationId !== null && round.inputArrow(stationId, arrow) === 'reset') prompt.flashError();
    }
    round.update(delta);

    const snapshot = round.snapshot();
    // Over: React hears it once, because without a round this frame is the last one to get here.
    if (snapshot.phase === 'ended') {
      EventBus.emit(GameEvents.RoundEnded, round.summary());
      this.round = null;
      prompt.hide();
      return;
    }
    views.render(snapshot);
    player.render(snapshot.held === null ? null : ICONS[snapshot.held.type], snapshot.speedMultiplier > 1);

    // The sequence shows only while the dev is next to the incident; once resolved, it is gone.
    const near = this.stations.find((s) => s.id === stationId);
    const incident = snapshot.stations.find((s) => s.id === stationId)?.incident ?? null;
    if (near !== undefined && incident !== null) {
      prompt.show(near.x + near.w / 2, near.y + near.h / 2, incident.sequence, incident.typed);
    } else {
      prompt.hide();
    }
  }
}
