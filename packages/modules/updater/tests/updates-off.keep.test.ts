/* @layer electron-main @kind test */
import { describe, expect, it } from 'vitest';
import { updatesOff } from '../src/main/updates-off';

describe('K1 updates off by environment', { tags: ['critical'] }, () => {
  it('is off when any named variable holds a value other than 0', () => {
    expect(updatesOff({ LAUNCHER: '1' }, ['LAUNCHER'])).toBe(true);
    expect(updatesOff({ SECOND: 'yes' }, ['LAUNCHER', 'SECOND'])).toBe(true);
  });

  it('stays on for unset, empty or 0 values, and with no names', () => {
    expect(updatesOff({}, ['LAUNCHER'])).toBe(false);
    expect(updatesOff({ LAUNCHER: '' }, ['LAUNCHER'])).toBe(false);
    expect(updatesOff({ LAUNCHER: '0' }, ['LAUNCHER'])).toBe(false);
    expect(updatesOff({ LAUNCHER: '1' })).toBe(false);
  });
});
