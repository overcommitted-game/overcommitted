import { Input, Physics, Scenes, type Scene } from 'phaser';
import type { Arrow } from '../core/types';
import { PLAYER_SPEED } from '../data/balance';
import { ICONS } from '../data/icons';
import { keyInput } from './keys';

/** The dev: a placeholder rectangle with an arcade body, moved with WASD, acting with E, typing arrows. */
export function createPlayer(scene: Scene, x: number, y: number) {
  const sprite = scene.add.rectangle(x, y, 10, 12, 0xf2c14e);
  scene.physics.add.existing(sprite);
  const body = sprite.body;
  const keyboard = scene.input.keyboard;
  if (!(body instanceof Physics.Arcade.Body) || keyboard === null) {
    throw new Error('The player needs arcade physics and a keyboard');
  }
  body.setCollideWorldBounds(true);

  // Phaser keys are for what is held (moving, working); presses come straight from the DOM, below.
  const { W, A, S, D, E } = Input.Keyboard.KeyCodes;
  const keys = { up: keyboard.addKey(W), left: keyboard.addKey(A), down: keyboard.addKey(S), right: keyboard.addKey(D) };
  const action = keyboard.addKey(E);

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
  const held = scene.add.text(x, y, '', { fontSize: '10px' }).setOrigin(0.5, 1);
  const coffee = scene.add.text(x, y, ICONS.coffee, { fontSize: '7px' }).setOrigin(0, 1).setVisible(false);

  return {
    sprite,
    /** True once per press of E since the last call. */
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
    },
    respawn(): void {
      body.reset(x, y);
    },
    /** Above the dev: the icon of what they hold, and a small coffee while the buff lasts. */
    render(heldIcon: string | null, buffed: boolean): void {
      held.setText(heldIcon ?? '').setPosition(sprite.x, sprite.y - 7);
      coffee.setVisible(buffed).setPosition(sprite.x + 5, sprite.y - 7);
    },
  };
}
