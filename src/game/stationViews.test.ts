import { expect, test } from 'vitest';
import type { StationView } from '../core/types';
import { ICONS } from '../data/icons';
import { TEXTS } from '../data/texts';
import { stationOverlay } from './stationViews';

const view = (over: Partial<StationView>): StationView => ({
  id: 'x-1',
  type: 'notebook',
  item: null,
  agent: null,
  incident: null,
  workProgress: null,
  ...over,
});

test('shows nothing on a station at rest', () => {
  expect(stationOverlay(view({}))).toEqual({ bar: null, ready: false, icon: null, incident: null });
});

test('shows the work in progress as a bar', () => {
  expect(stationOverlay(view({ workProgress: 0.4 })).bar).toBe(0.4);
});

test("shows a working agent's progress as a bar, and a ready agent as ready", () => {
  const working = stationOverlay(view({ type: 'agent', agent: { state: 'working', progress: 0.25 } }));
  const ready = stationOverlay(view({ type: 'agent', agent: { state: 'ready', progress: 0 } }));
  expect(working).toMatchObject({ bar: 0.25, ready: false });
  expect(ready).toMatchObject({ bar: null, ready: true });
});

test('shows the icon of the item on the station', () => {
  const overlay = stationOverlay(view({ type: 'counter', item: { type: 'pr', taskId: 1 } }));
  expect(overlay.icon).toBe(ICONS.pr);
});

test('shows the incident name on a blocked station, instead of its work bar', () => {
  const overlay = stationOverlay(view({ workProgress: 0.5, incident: { kind: 'fire', sequence: ['up'], typed: 0 } }));
  expect(overlay).toMatchObject({ incident: TEXTS.incidents.fire, bar: null });
});
