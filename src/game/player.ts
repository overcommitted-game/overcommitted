import { Input, Physics, Scenes, type Scene } from 'phaser';
import type { Arrow } from '../core/types';
import { PLAYER_SPEED } from '../data/balance';
import { ICONS } from '../data/icons';
import { facingFrom, walkFrame, type Facing } from './facing';
import { keyInput } from './keys';

// MetroCity (CREDITS.md): a body with clothes and hair on top, drawn bottom to top. Each sheet has rows
// of 24 frames of 32×32 px; `row` picks the skin and the hairstyle.
const LAYERS = [
  { key: 'dev-body', file: 'character-model', row: 0 },
  { key: 'dev-outfit', file: 'outfit5', row: 0 },
  { key: 'dev-hair', file: 'hairs', row: 0 },
];
const FRAMES_PER_ROW = 24;

/** Queues the dev's sheets; call it from the scene's preload. */
export function loadPlayerArt(scene: Scene): void {
  scene.load.image('dev-shadow', 'assets/metrocity/shadow.png');
  for (const { key, file } of LAYERS) {
    scene.load.spritesheet(key, `assets/metrocity/${file}.png`, { frameWidth: 32, frameHeight: 32 });
  }
}

/** The dev: MetroCity layers in a container with an arcade body, moved with WASD, acting with space, typing arrows. */
export function createPlayer(scene: Scene, x: number, y: number) {
  const layers = LAYERS.map(({ key, row }) => ({ row, sprite: scene.add.sprite(0, 0, key, row * FRAMES_PER_ROW) }));
  const sprite = scene.add.container(x, y, [scene.add.image(0, 0, 'dev-shadow'), ...layers.map((l) => l.sprite)]);
  scene.physics.add.existing(sprite);
  const body = sprite.body;
  const keyboard = scene.input.keyboard;
  if (!(body instanceof Physics.Arcade.Body) || keyboard === null) {
    throw new Error('The player needs arcade physics and a keyboard');
  }
  // The body is only the feet, so the head can stand in front of a station or the wall.
  body.setSize(10, 8, false).setOffset(-5, 7).setCollideWorldBounds(true);
  let facing: Facing = 'down';

  // Phaser keys are for what is held (moving, working); presses come straight from the DOM, below.
  const { W, A, S, D, SPACE } = Input.Keyboard.KeyCodes;
  const keys = { up: keyboard.addKey(W), left: keyboard.addKey(A), down: keyboard.addKey(S), right: keyboard.addKey(D) };
  const action = keyboard.addKey(SPACE);

  // Phaser drops a press shorter than one frame (JustDown) and replays its queued key events when
  // several land in one frame (a fast arrow counts twice). The DOM keydown sees each press once, in order.
  let tapped = false;
  const arrows: Arrow[] = [];
  const onKeyDown = (event: KeyboardEvent) => {
    const input = keyInput(event);
    if (input === 'tap') tapped = true;
    else if (input !== null) arrows.push(input);
  };
  window.addEventListener('keydown', onKeyDown);
  const stopListening = () => {
    window.removeEventListener('keydown', onKeyDown);
  };
  scene.events.once(Scenes.Events.SHUTDOWN, stopListening);
  scene.events.once(Scenes.Events.DESTROY, stopListening);
  const held = scene.add.image(x, y, ICONS.prompt).setOrigin(0.5, 1).setVisible(false);
  const coffee = scene.add.image(x, y, ICONS.coffee).setOrigin(0, 1).setVisible(false);

  return {
    sprite,
    /** Where the dev stands: the center of the feet, for finding the station in reach. */
    feet(): { x: number; y: number } {
      return body.center;
    },
    /** True once per press of space since the last call. */
    takeTap(): boolean {
      const wasTapped = tapped;
      tapped = false;
      return wasTapped;
    },
    isActing(): boolean {
      return action.isDown;
    },
    /** The arrows pressed since the last call, oldest first. */
    takeArrows(): Arrow[] {
      return arrows.splice(0);
    },
    move(speedMultiplier: number): void {
      const dx = Number(keys.right.isDown) - Number(keys.left.isDown);
      const dy = Number(keys.down.isDown) - Number(keys.up.isDown);
      // normalize() keeps diagonals as fast as straight lines (and leaves (0, 0) alone).
      body.velocity.set(dx, dy).normalize().scale(PLAYER_SPEED * speedMultiplier);
      facing = facingFrom(dx, dy, facing);
      const frame = walkFrame(facing, dx !== 0 || dy !== 0, scene.time.now);
      for (const { row, sprite } of layers) sprite.setFrame(row * FRAMES_PER_ROW + frame);
    },
    respawn(): void {
      body.reset(x, y);
    },
    /** Above the dev: the icon of what they hold, and a coffee while the buff lasts. */
    render(heldIcon: string | null, buffed: boolean): void {
      held.setVisible(heldIcon !== null).setPosition(sprite.x, sprite.y - 14);
      if (heldIcon !== null) held.setTexture(heldIcon);
      coffee.setVisible(buffed).setPosition(sprite.x + 7, sprite.y - 14);
    },
  };
}
