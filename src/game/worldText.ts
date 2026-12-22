import type { Scene } from 'phaser';

/**
 * Text in the world: HTML over the canvas, so it stays sharp when the canvas is stretched to fill the screen.
 * The class says how it looks and where it goes from (x, y): `above`, `below` or `center` (ui.css). Phaser could
 * place it too, but it measures the text only once, before its font loads, and would leave it off center.
 */
export function worldText(scene: Scene, x: number, y: number, className: string, text = '') {
  const element = scene.add.dom(x, y, 'div').setOrigin(0).setClassName(`world-text ${className}`);
  element.node.textContent = text;
  return element;
}
