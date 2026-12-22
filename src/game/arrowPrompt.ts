import type { GameObjects, Scene } from 'phaser';
import type { Arrow } from '../core/types';
import { ARROW_ICONS } from '../data/icons';
import { worldText } from './worldText';

const SPACING = 10; // px between arrows

/** The arrow sequence that resolves an incident, drawn over the station in reach. */
export function createArrowPrompt(scene: Scene) {
  const back = scene.add.rectangle(0, 0, 0, 14, 0x1d1d2b, 0.85).setVisible(false);
  const glyphs: GameObjects.DOMElement[] = [];

  return {
    show(x: number, y: number, sequence: Arrow[], typed: number): void {
      back
        .setSize(sequence.length * SPACING + 6, 14)
        .setPosition(x, y)
        .setVisible(true);
      while (glyphs.length < sequence.length) glyphs.push(worldText(scene, 0, 0, 'center arrow'));
      const left = x - ((sequence.length - 1) * SPACING) / 2;
      glyphs.forEach((glyph, i) => {
        const arrow = sequence[i];
        if (arrow === undefined) {
          glyph.setVisible(false);
          return;
        }
        // The arrows already typed fade out, so the next one stands out.
        if (glyph.node.textContent !== ARROW_ICONS[arrow]) glyph.node.textContent = ARROW_ICONS[arrow];
        glyph
          .setPosition(left + i * SPACING, y)
          .setAlpha(i < typed ? 0.3 : 1)
          .setVisible(true);
      });
    },
    hide(): void {
      back.setVisible(false);
      for (const glyph of glyphs) glyph.setVisible(false);
    },
    /** A wrong arrow restarts the sequence: a short shake says so. */
    flashError(): void {
      scene.cameras.main.shake(120, 0.004);
    },
  };
}
