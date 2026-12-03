import { Input, Physics, type Scene } from 'phaser';
import { PLAYER_SPEED } from '../data/balance';
import { ICONS } from '../data/icons';

/** The dev: a placeholder rectangle with an arcade body, moved with WASD, acting with E. */
export function createPlayer(scene: Scene, x: number, y: number) {
  const sprite = scene.add.rectangle(x, y, 10, 12, 0xf2c14e);
  scene.physics.add.existing(sprite);
  const body = sprite.body;
  const keyboard = scene.input.keyboard;
  if (!(body instanceof Physics.Arcade.Body) || keyboard === null) {
    throw new Error('The player needs arcade physics and a keyboard');
  }
  body.setCollideWorldBounds(true);

  const { W, A, S, D, E } = Input.Keyboard.KeyCodes;
  const keys = { up: keyboard.addKey(W), left: keyboard.addKey(A), down: keyboard.addKey(S), right: keyboard.addKey(D) };
  const action = keyboard.addKey(E);
  // Phaser's JustDown misses a tap shorter than one frame (key up clears it), so remember every press.
  let tapped = false;
  action.on('down', () => {
    tapped = true;
  });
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
