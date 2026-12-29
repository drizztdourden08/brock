/* @layer core @kind test */
import { rangesProofOf } from '@drizztdourden08/archipelia-lobby-protocol';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { answerBuildProof } from '../src/main/build-proof/answer-build-proof';
import type { BuildProofDeps } from '../src/main/build-proof/build-proof.type';
import { ASAR_BYTES, challengeOf, createInstall } from './build-proof.fixture';

let deps: BuildProofDeps;
let remove: () => Promise<void>;

beforeAll(async () => { ({ deps, remove } = await createInstall()); });
afterAll(async () => { await remove(); });

const REFUSED_NAMES = [
  '/resources/app.asar', '\\\\server\\share\\app.asar', 'C:\\Windows\\win.ini', 'C:resources/app.asar',
  '../outside/other.dll', 'resources/../data/save.dat', 'resources/app.asar\u0000', 'resources/app.asar:stream',
  'resources/app.asar.', 'resources//app.asar', 'resources/away/other.dll', 'resources/mine/save.dat',
  'data/save.dat', 'notes.txt', 'resources', 'resources/missing.bin',
];

describe('build proof of a desktop install', { tags: ['critical'] }, () => {
  it('matches the proof of the same bytes', async () => {
    const challenge = challengeOf('resources/app.asar', 3, 8);
    const hash = await rangesProofOf(challenge, () => Promise.resolve(ASAR_BYTES.subarray(3, 11)));
    await expect(answerBuildProof(challenge, deps)).resolves.toEqual({ ok: true, hash });
  });

  it.each(REFUSED_NAMES)('refuses %j and names no absolute path', async (file) => {
    const result = await answerBuildProof(challengeOf(file), deps);
    expect(result).toMatchObject({ ok: false });
    expect(JSON.stringify(result)).not.toContain('brock-build-proof-');
  });

  it('keeps user data unreadable when the app allows every file', async () => {
    const result = await answerBuildProof(challengeOf('data/save.dat'), { ...deps, allows: () => true });
    expect(result).toEqual({ ok: false, reason: 'a file is not a program file' });
  });

  it('lets the app narrow and extend the program files', async () => {
    await expect(answerBuildProof(challengeOf('notes.txt'), { ...deps, allows: () => true })).resolves.toMatchObject({ ok: true });
    await expect(answerBuildProof(challengeOf('resources/app.asar'), { ...deps, allows: () => false })).resolves.toMatchObject({ ok: false });
  });

  it('fails the whole answer on a short read', async () => {
    const challenge = challengeOf('resources/app.asar');
    challenge.ranges.push({ file: 'resources/app.asar', offset: 18, length: 4 });
    await expect(answerBuildProof(challenge, deps)).resolves.toEqual({ ok: false, reason: 'a range goes past the end of its file' });
  });

  it.each([[-1, 4], [0.5, 4], [0, 0], [0, -1], [0, 1_048_577], [Number.MAX_SAFE_INTEGER + 1, 4]])(
    'refuses offset %s with length %s',
    async (offset, length) => {
      await expect(answerBuildProof(challengeOf('resources/app.asar', offset, length), deps)).resolves.toMatchObject({ ok: false });
    },
  );

  it('caps the number of ranges and the total bytes', async () => {
    const ranges = Array.from({ length: 17 }, () => challengeOf('resources/app.asar').ranges).flat();
    const many = { ...challengeOf('resources/app.asar'), ranges };
    await expect(answerBuildProof(many, deps)).resolves.toEqual({ ok: false, reason: 'the number of ranges is not allowed' });
    await expect(answerBuildProof(challengeOf('resources/app.asar'), { ...deps, maxTotalBytes: 3 })).resolves.toMatchObject({ ok: false });
  });

  it('claims no proof for a development run', async () => {
    const result = await answerBuildProof(challengeOf('resources/app.asar'), { ...deps, packaged: false });
    expect(result).toEqual({ ok: false, reason: 'an unpackaged development run has no build proof' });
  });
});
