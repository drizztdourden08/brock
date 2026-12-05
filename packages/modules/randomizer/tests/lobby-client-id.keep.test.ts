/* @layer core @kind test */
import { describe, expect, it } from 'vitest';
import { createLobbyClientInfo } from '../src/archipelago/lobby';
import { TOY_IDENTITY } from './lobby-toy.constants';

const PLATFORM = { os: 'windows', arch: 'x64' } as const;

describe('K1 the hello names a signed build by its signed client id', { tags: ['critical'] }, () => {
  it('uses the signed id and name when the build ships its world proof', () => {
    const info = createLobbyClientInfo(TOY_IDENTITY, { version: '1.2.3', platform: PLATFORM, signed: true });
    expect([info.id, info.name]).toEqual(['toy-app', 'Toy App']);
  });

  it('keeps the unsigned id for a build with no proof', () => {
    const info = createLobbyClientInfo(TOY_IDENTITY, { version: '1.2.3', platform: PLATFORM, signed: false });
    expect([info.id, info.name]).toEqual(['toy-app-unsigned', 'Toy App (unsigned build)']);
  });
});
