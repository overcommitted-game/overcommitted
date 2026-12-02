import { Input, Physics, type Scene } from 'phaser';
import { PLAYER_SPEED } from '../data/balance';

/** The dev: a placeholder rectangle with an arcade body, moved with WASD. */
export function createPlayer(scene: Scene, x: number, y: number) {
  const sprite = scene.add.rectangle(x, y, 10, 12, 0xf2c14e);
  scene.physics.add.existing(sprite);
  const body = sprite.body;
  const keyboard = scene.input.keyboard;
  if (!(body instanceof Physics.Arcade.Body) || keyboard === null) {
    throw new Error('The player needs arcade physics and a keyboard');
  }
  body.setCollideWorldBounds(true);

  const { W, A, S, D } = Input.Keyboard.KeyCodes;
  const keys = { up: keyboard.addKey(W), left: keyboard.addKey(A), down: keyboard.addKey(S), right: keyboard.addKey(D) };

  return {
    sprite,
    move(speedMultiplier: number): void {
      const dx = Number(keys.right.isDown) - Number(keys.left.isDown);
      const dy = Number(keys.down.isDown) - Number(keys.up.isDown);
      // normalize() keeps diagonals as fast as straight lines (and leaves (0, 0) alone).
      body.velocity.set(dx, dy).normalize().scale(PLAYER_SPEED * speedMultiplier);
    },
  };
}
