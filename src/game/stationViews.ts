import type { Scene } from 'phaser';
import type { GameSnapshot, StationView } from '../core/types';
import { ICONS } from '../data/icons';
import { TEXTS } from '../data/texts';

/** What a station shows on top: a progress bar, the ready sign, the icon of its item, its incident. */
export function stationOverlay(view: StationView): {
  bar: number | null;
  ready: boolean;
  icon: string | null;
  incident: string | null;
} {
  const { agent, item, workProgress, incident } = view;
  const bar = agent?.state === 'working' ? agent.progress : workProgress;
  return {
    // A blocked station shows its incident, not the work it cannot go on with.
    bar: incident === null ? bar : null,
    ready: agent?.state === 'ready',
    icon: item === null ? null : ICONS[item.type],
    incident: incident === null ? null : TEXTS.incidents[incident.kind],
  };
}

const BLINK_MS = 300;

/** Draws each station's overlay above its rectangle (in px). Placeholders until the art (T13). */
export function createStationViews(scene: Scene, rects: Array<{ id: string; x: number; y: number; w: number; h: number }>) {
  const views = new Map(
    rects.map(({ id, x, y, w, h }) => {
      const center = x + w / 2;
      return [
        id,
        {
          alarm: scene.add.rectangle(x, y, w, h, 0xd7263d, 0.6).setOrigin(0).setVisible(false),
          incident: scene.add
            .text(center, y - 2, '', {
              fontFamily: 'monospace',
              fontSize: '8px',
              color: '#ff6b6b',
              align: 'center',
              wordWrap: { width: 110 },
            })
            .setOrigin(0.5, 1),
          barBack: scene.add.rectangle(x, y - 5, w, 3, 0x1d1d2b).setOrigin(0).setVisible(false),
          bar: scene.add.rectangle(x, y - 5, w, 3, 0x7ed957).setOrigin(0).setVisible(false),
          ready: scene.add
            .text(center, y - 4, TEXTS.agentReady, { fontFamily: 'monospace', fontSize: '8px', color: '#ffd23f' })
            .setOrigin(0.5)
            .setVisible(false),
          icon: scene.add.image(center, y - 9, ICONS.prompt).setOrigin(0.5, 1).setVisible(false),
        },
      ];
    }),
  );

  return {
    render(snapshot: GameSnapshot): void {
      const blinkOn = Math.floor(scene.time.now / BLINK_MS) % 2 === 0;
      for (const station of snapshot.stations) {
        const view = views.get(station.id);
        if (view === undefined) continue;
        const { bar, ready, icon, incident } = stationOverlay(station);
        view.alarm.setVisible(incident !== null);
        view.incident.setText(incident ?? '');
        view.barBack.setVisible(bar !== null);
        view.bar.setVisible(bar !== null).setScale(bar ?? 0, 1);
        view.ready.setVisible(ready && blinkOn);
        view.icon.setVisible(icon !== null);
        if (icon !== null) view.icon.setTexture(icon);
      }
    },
  };
}
