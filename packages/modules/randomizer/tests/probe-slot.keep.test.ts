/* @layer core @kind test */
import { describe, expect, it, vi } from 'vitest';
import type { ProbeResult, ProbeSlot, SlotReading } from '../src/archipelago';
import { probeServer } from '../src/archipelago';
import { createFakeSocketFactory } from './fake-socket.fixture';

const GAME = 'Toy';
const roomInfo = { cmd: 'RoomInfo', games: [GAME], version: { major: 0, minor: 6, build: 7, class: 'Version' } };
const connected = { cmd: 'Connected', team: 0, slot: 1, checked_locations: [], missing_locations: [], slot_data: { world: '2' } };
const accepts: SlotReading<unknown> = { kind: 'ok', deathLink: false, placement: () => null };

const probeSlot = (reading: SlotReading<unknown> = accepts) => {
  const factory = createFakeSocketFactory();
  const read = vi.fn<ProbeSlot['read']>(() => reading);
  const answer = probeServer({
    url: 'localhost:38281', game: GAME, slot: { slotName: 'Me', password: 'pw', read }, createSocket: factory.createSocket,
  });
  factory.last().open();
  factory.last().receive([roomInfo]);
  return { factory, read, answer };
};

const refusal = (key: string): ProbeResult => ({ ok: false, refused: true, reason: expect.objectContaining({ key }) as never });

describe('server check with a slot', { tags: ['critical'] }, () => {
  it('joins as a tracker without items and asks for the slot data', async () => {
    const { factory, read, answer } = probeSlot();
    expect(factory.sentPackets()).toEqual([[expect.objectContaining({
      cmd: 'Connect', game: GAME, name: 'Me', password: 'pw', items_handling: 0, tags: ['Tracker', 'NoText'], slot_data: true,
    })]]);
    factory.last().receive([connected]);
    expect(await answer).toMatchObject({ ok: true, version: '0.6.7' });
    expect(read).toHaveBeenCalledWith({ world: '2' });
    expect(factory.last().closed).toBe(true);
  });

  it('passes on the reason the game gives', async () => {
    const { factory, answer } = probeSlot({ kind: 'version', message: 'This room needs world 2.' });
    factory.last().receive([connected]);
    expect(await answer).toEqual({ ok: false, refused: true, reason: 'This room needs world 2.' });
  });

  it('refuses slot data the game cannot read', async () => {
    const { factory, answer } = probeSlot({ kind: 'malformed' });
    factory.last().receive([connected]);
    expect(await answer).toEqual(refusal('randomizer:probe.slot-data'));
  });

  it('names what the room refuses', async () => {
    const { factory, read, answer } = probeSlot();
    factory.last().receive([{ cmd: 'ConnectionRefused', errors: ['InvalidPassword'] }]);
    expect(await answer).toEqual(refusal('randomizer:notice.refused.password'));
    expect(read).not.toHaveBeenCalled();
  });

  it('says when the room closes before it answers for the slot', async () => {
    const { factory, answer } = probeSlot();
    factory.last().drop();
    expect(await answer).toEqual({ ok: false, reason: expect.objectContaining({ key: 'randomizer:probe.slot-closed' }) as never });
  });
});
