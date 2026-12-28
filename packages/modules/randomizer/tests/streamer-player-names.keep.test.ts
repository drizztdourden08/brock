/* @layer core @kind test */
import { describe, expect, it } from 'vitest';
import { maskLine } from '../src/renderer/streamer/mask-line';
import { playerNamesOf } from '../src/renderer/streamer/player-names-of';
import { secretsOf } from '../src/renderer/streamer/secrets-of';

const PLACEHOLDER = 'Hidden';
const LINE = 'Robin sent Sword to Bobby (Marin)';
const PLAYERS = [{ name: 'Robin', alias: 'Robin' }, { name: 'Marin', alias: 'Bobby (Marin)' }];

describe('player names under streamer mode', { tags: ['critical'] }, () => {
  it('masks every slot name and alias in a line', () => {
    const secrets = secretsOf({ seeds: [], servers: [], names: playerNamesOf(PLAYERS) });
    expect(maskLine(LINE, secrets, PLACEHOLDER)).toBe('Hidden sent Sword to Hidden');
  });

  it('leaves the line as it is when there is nothing to hide', () => {
    expect(maskLine(LINE, [], PLACEHOLDER)).toBe(LINE);
  });
});
