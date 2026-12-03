import type { StationView } from '../core/types';
import { ICONS } from '../data/icons';

/** What a station shows on top: a progress bar, the ready sign, the icon of its item. */
export function stationOverlay(view: StationView): { bar: number | null; ready: boolean; icon: string | null } {
  const { agent, item, workProgress } = view;
  return {
    bar: agent?.state === 'working' ? agent.progress : workProgress,
    ready: agent?.state === 'ready',
    icon: item === null ? null : ICONS[item.type],
  };
}
