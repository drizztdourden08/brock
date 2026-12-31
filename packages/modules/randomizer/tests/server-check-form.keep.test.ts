/* @layer renderer-shell @kind test */
// @vitest-environment happy-dom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { ArchipelagoGame } from '../src/contract/archipelago-game.type';
import type { RandomizerGame } from '../src/contract/randomizer-game.type';
import { useRandomizerGameStore } from '../src/renderer/game-registry/behavior/useRandomizerGameStore';
import { ServerFields } from '../src/renderer/online/connection-step/ServerFields';
import { useStreamerModeStore } from '../src/renderer/streamer/behavior/useStreamerModeStore';
import { createFakeSocketFactory } from './fake-socket.fixture';
import type { FakeSocketFactory } from './fake-socket.fixture';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const FORM = { host: 'localhost', port: '38281', slotName: 'Zelda', password: '', deathLink: false };
const REASON = 'Zelda plays world 2, this game has world 1.';

let root: Root;
let host: HTMLElement;
let sockets: FakeSocketFactory;

const draw = (slotName: string): void =>
  act(() => root.render(createElement(ServerFields, { value: { ...FORM, slotName }, values: {}, onChange: () => undefined })));

const answerText = (): string | undefined =>
  [...host.querySelectorAll('[role="status"]')].map((region) => region.textContent).find((line) => line !== '');

const checkRefused = async (): Promise<void> => {
  const buttons = [...host.querySelectorAll('button')];
  act(() => buttons[buttons.length - 1]?.click());
  await act(async () => {
    sockets.last().open();
    sockets.last().receive([{ cmd: 'RoomInfo', games: ['Toy'] }]);
    sockets.last().receive([{ cmd: 'Connected', team: 0, slot: 1, checked_locations: [], missing_locations: [], slot_data: {} }]);
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
};

beforeEach(() => {
  sockets = createFakeSocketFactory();
  const archipelago: ArchipelagoGame<unknown, unknown> = {
    name: 'Toy',
    locationKeyOf: () => null,
    locationIdOf: () => null,
    slot: () => ({ kind: 'version', message: REASON }),
    receivedAction: () => null,
    createSocket: sockets.createSocket,
  };
  useRandomizerGameStore.getState().register({ id: 'toy', archipelago } as RandomizerGame<unknown>);
  host = document.createElement('div');
  document.body.append(host);
  root = createRoot(host);
  draw(FORM.slotName);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
  useRandomizerGameStore.setState({ game: null });
  useStreamerModeStore.setState({ streamerMode: false });
});

describe('Check server in the profile form', { tags: ['critical'] }, () => {
  it('shows the reason of the game, and drops it when the form changes', async () => {
    await checkRefused();
    expect(answerText()).toBe(REASON);
    draw('Link');
    expect(answerText()).toBeUndefined();
  });

  it('keeps the slot name out of the reason in streamer mode', async () => {
    act(() => useStreamerModeStore.setState({ streamerMode: true }));
    await checkRefused();
    expect(answerText()).toContain('plays world 2');
    expect(answerText()).not.toContain('Zelda');
  });
});
