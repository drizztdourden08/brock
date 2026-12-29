/* @layer core @kind test */
import type { BuildChallenge } from '@drizztdourden08/archipelia-lobby-protocol';
import { describe, expect, it, vi } from 'vitest';
import type { BuildProofResult } from '../src/ipc/build-proof.type';
import { hostBuildAnswer } from '../src/renderer/archipelia/build/host-build-answer';

const host = vi.hoisted((): { result: BuildProofResult | null } => ({ result: null }));

vi.mock('../src/renderer/archipelia/socket/randomizer-api', () => ({
  randomizerApi: () => (host.result === null ? null : { answerBuildProof: () => Promise.resolve(host.result) }),
}));

const CHALLENGE: BuildChallenge = { type: 'build.challenge', id: 'c1', nonce: 'n1', deadlineMs: 1000, method: 'ranges', ranges: [] };

describe('the build answer of the host', { tags: ['critical'] }, () => {
  it('is absent without a host', () => {
    host.result = null;
    expect(hostBuildAnswer()).toBeUndefined();
  });

  it('gives the hash of the host, or throws its reason', async () => {
    host.result = { ok: true, hash: 'ab' };
    await expect(hostBuildAnswer()?.(CHALLENGE)).resolves.toEqual({ hash: 'ab' });
    host.result = { ok: false, reason: 'no proof' };
    await expect(hostBuildAnswer()?.(CHALLENGE)).rejects.toThrow('no proof');
  });
});
