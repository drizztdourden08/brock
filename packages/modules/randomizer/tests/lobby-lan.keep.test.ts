/* @layer core @kind test */
import { buildBeacon } from '@drizztdourden08/archipelia-lobby-protocol';
import { describe, expect, it } from 'vitest';
import { parseSighting } from '../src/archipelago/lobby';

const BEACON = { name: 'Friday seeds', id: 'srv_4f2a9c', protocol: 1, open: true, port: 38290 };

const sight = (beacon: Parameters<typeof buildBeacon>[0]) =>
  parseSighting({ kind: 'beacon', address: '192.168.1.4', data: Buffer.from(buildBeacon(beacon)).toString('base64') });

describe('a beacon on the network', { tags: ['standard'] }, () => {
  it('lists a server with an Archipelago version as compatible', () => {
    expect(sight({ ...BEACON, ap: '0.6.8' })).toMatchObject({ ok: true, server: { archipelagoVersion: '0.6.8', compatible: true } });
  });

  it('lists a race server without one as not compatible with the version 1 list', () => {
    expect(sight({ ...BEACON, protocol: 2, play: ['race'] })).toMatchObject({ ok: true, server: { protocol: 2, compatible: false } });
  });
});
