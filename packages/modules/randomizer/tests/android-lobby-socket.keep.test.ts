/* @layer renderer-shell @kind test */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { LobbySocketEvent } from '../src/ipc/lobby-socket-event.type';

const fakePlugin = () => {
  const listeners: ((event: LobbySocketEvent) => void)[] = [];
  const plugin = {
    addListener: vi.fn((_name: string, listener: (event: LobbySocketEvent) => void) => {
      listeners.push(listener);
      return { remove: vi.fn() };
    }),
    open: vi.fn((_request: { id: string; url: string }) => Promise.resolve()),
    send: vi.fn(() => Promise.resolve()),
    close: vi.fn(() => Promise.resolve()),
  };
  return { plugin, fire: (event: LobbySocketEvent) => { for (const listener of listeners) listener(event); } };
};

const onAndroid = (plugin: object, isNativePlatform = () => true) => {
  vi.stubGlobal('window', { Capacitor: { isNativePlatform, Plugins: { BrockLobbySocket: plugin } } });
};

const freshSocket = async () => (await import('../src/renderer/archipelia/socket/create-main-socket')).createMainSocket;

const URL = 'wss://lobby.test/lobby';

beforeEach(() => { vi.resetModules(); });

afterEach(() => { vi.unstubAllGlobals(); });

describe('K1 createMainSocket on Android', { tags: ['critical'] }, () => {
  it('opens through the native plugin and passes its events to the socket that owns them', async () => {
    const { plugin, fire } = fakePlugin();
    onAndroid(plugin);
    const createMainSocket = await freshSocket();
    const seen: string[] = [];
    const socket = createMainSocket(URL);
    socket.onOpen(() => seen.push('open'));
    socket.onMessage((text) => seen.push(text));
    socket.onClose((code) => seen.push(String(code)));
    const id = plugin.open.mock.calls[0]?.[0].id ?? '';
    expect(plugin.open).toHaveBeenCalledWith({ id, url: URL });
    expect(plugin.addListener.mock.invocationCallOrder[0]).toBeLessThan(plugin.open.mock.invocationCallOrder[0] ?? 0);
    fire({ id, kind: 'open' });
    fire({ id: 'other', kind: 'message', text: 'not mine' });
    fire({ id, kind: 'message', text: 'hello' });
    socket.send('hi');
    socket.close();
    fire({ id, kind: 'close', code: 1000 });
    expect(plugin.send).toHaveBeenCalledWith({ id, data: 'hi' });
    expect(plugin.close).toHaveBeenCalledWith({ id });
    expect(seen).toEqual(['open', 'hello', '1000']);
  });

  it('reports a close when the plugin refuses the address', async () => {
    const { plugin } = fakePlugin();
    plugin.open.mockRejectedValueOnce(new Error('The lobby address is not valid.'));
    onAndroid(plugin);
    const closed = vi.fn();
    (await freshSocket())('nonsense').onClose(closed);
    await vi.waitFor(() => { expect(closed).toHaveBeenCalledTimes(1); });
  });

  it('keeps the browser socket when the page is not a native app', async () => {
    const { plugin } = fakePlugin();
    onAndroid(plugin, () => false);
    const opened = vi.fn();
    vi.stubGlobal('WebSocket', class { constructor(url: string) { opened(url); } addEventListener = vi.fn(); });
    (await freshSocket())(URL);
    expect(opened).toHaveBeenCalledWith(URL);
    expect(plugin.open).not.toHaveBeenCalled();
  });
});
