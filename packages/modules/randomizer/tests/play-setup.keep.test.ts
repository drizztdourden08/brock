/* @layer core @kind test */
import { describe, expect, it, vi } from 'vitest';
import { sha256Hex } from '../src/archipelago/lobby';
import { createRace, readyToStart, until } from './play-race.fixture';
import type { Json } from './play-socket.fixture';

const DATA = new TextEncoder().encode('the seed of this race');

const withData = (sha256: string) => (message: Json): Json => {
  if (message.type === 'welcome') return { ...message, need: [sha256] };
  if (message.type !== 'lobby.setup') return message;
  const setup = message.setup as object;
  return { ...message, setup: { ...setup, data: { sha256, size: DATA.length, fileId: 'f_1' } } };
};

describe('setup data', { tags: ['standard'] }, () => {
  it('is fetched and checked by a guest', async () => {
    const sha256 = await sha256Hex(DATA);
    const race = createRace({
      rewrite: withData(sha256),
      intercept: (message, inject) => {
        if (message.type !== 'file.get') return false;
        const data = Buffer.from(DATA).toString('base64');
        inject({ type: 'file.chunk', re: message.seq, fileId: 'f_1', offset: 0, data });
        inject({ type: 'file.done', re: message.seq, fileId: 'f_1', sha256 });
        return true;
      },
    });
    const lobby = await race.open();
    const checkSetup = vi.fn(() => Promise.resolve(null));
    const guest = race.join(lobby, 'Guest', {}, { checkSetup });
    await until(guest, readyToStart);
    expect(checkSetup).toHaveBeenCalledWith(expect.objectContaining({ play: 'race' }), DATA);
    guest.close();
  });

  it('is uploaded by the host that holds it', async () => {
    const sha256 = await sha256Hex(DATA);
    const race = createRace({
      rewrite: withData(sha256),
      intercept: (message, inject) => {
        if (message.type === 'upload.begin') inject({ type: 'upload.ready', sha256, offset: 0 });
        if (message.type === 'upload.chunk') inject({ type: 'upload.done', sha256, ok: true });
        return message.type.startsWith('upload.');
      },
    });
    const lobby = await race.open();
    const host = race.join(lobby, 'Host', { hostToken: lobby.hostToken, setupData: DATA });
    await until(host, readyToStart);
    await vi.waitFor(() => expect(race.sockets.sent('upload.chunk')).toHaveLength(1));
    expect(race.sockets.sent('upload.begin')[0]).toMatchObject({ kind: 'setup', sha256, size: DATA.length });
    expect(race.sockets.sent('file.get')).toEqual([]);
    host.close();
  });
});
