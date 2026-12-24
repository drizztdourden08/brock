/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Limits } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyProblem } from '../failure';
import type { InfoCheckInput } from './lobby-info-problems.type';
import { MIB, TOO_LARGE_KEYS } from './size-problems.constants';

const mib = (bytes: number): string => (bytes / MIB).toFixed(1);

const tooLarge = (what: keyof typeof TOO_LARGE_KEYS, bytes: number, limit: number): LobbyProblem => ({
  code: 'upload-too-large',
  message: msg(TOO_LARGE_KEYS[what], { size: mib(bytes), limit: mib(limit) }),
});

const sizeProblems = (limits: Limits, input: InfoCheckInput): LobbyProblem[] => {
  const found: LobbyProblem[] = [];
  if (input.worldBytes > limits.maxWorldBytes) found.push(tooLarge('world', input.worldBytes, limits.maxWorldBytes));
  const yaml = Math.max(0, ...input.yamlBytes);
  if (yaml > limits.maxYamlBytes) found.push(tooLarge('yaml', yaml, limits.maxYamlBytes));
  const total = input.worldBytes + input.yamlBytes.reduce((sum, size) => sum + size, 0);
  if (total > limits.maxMemberBytes) found.push(tooLarge('upload', total, limits.maxMemberBytes));
  return found;
};

export { sizeProblems };
