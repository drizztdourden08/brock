/* @layer renderer-shell @kind test */
import { describe, expect, it } from 'vitest';
import type { MenuEntry } from '../src/menu/menu.type';
import { entryOf, noop, resolved } from './menu-hook-fixtures';

describe('S2 a menu entry with a checked hook', { tags: ['standard'] }, () => {
  it('follows the value of the hook, and a static checked true still wins', () => {
    const state = { muted: false };
    const useMuted = (): boolean => state.muted;
    const entries: MenuEntry[] = [
      { key: 'mute', label: 'Mute', useChecked: useMuted, onClick: noop },
      { key: 'audio', label: 'Audio', children: [{ key: 'silence', label: 'Silence', checked: false, useChecked: useMuted, onClick: noop }, { key: 'on', label: 'On', checked: true, useChecked: () => false }] },
    ];
    const checkedIn = (menu: readonly MenuEntry[]): Record<string, boolean | undefined> => {
      const audio = entryOf(menu, 'audio')?.children ?? [];
      return { mute: entryOf(menu, 'mute')?.checked, silence: entryOf(audio, 'silence')?.checked, on: entryOf(audio, 'on')?.checked };
    };
    expect(checkedIn(resolved(entries))).toEqual({ mute: false, silence: false, on: true });
    state.muted = true;
    expect(checkedIn(resolved(entries))).toEqual({ mute: true, silence: true, on: true });
  });
});
