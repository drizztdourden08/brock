/* @layer renderer-shell @kind test */
import { describe, expect, it } from 'vitest';
import type { MenuEntry } from '../src/menu/menu.type';
import { entryOf, noop, resolved } from './menu-hook-fixtures';

describe('S2 a menu entry with a disabled hook', { tags: ['standard'] }, () => {
  it('is disabled while the hook says so, and a static disabled still wins', () => {
    const state = { running: false };
    const useNotRunning = (): boolean => !state.running;
    const entries: MenuEntry[] = [
      { key: 'save', label: 'Save state', useDisabled: useNotRunning, onClick: noop },
      { key: 'tools', label: 'Tools', children: [{ key: 'reset', label: 'Reset', useDisabled: useNotRunning, onClick: noop }, { key: 'off', label: 'Off', disabled: true, useDisabled: () => false }] },
    ];
    const disabledIn = (menu: readonly MenuEntry[]): Record<string, boolean> => {
      const tools = entryOf(menu, 'tools')?.children ?? [];
      return { save: entryOf(menu, 'save')?.disabled === true, reset: entryOf(tools, 'reset')?.disabled === true, off: entryOf(tools, 'off')?.disabled === true };
    };
    expect(disabledIn(resolved(entries))).toEqual({ save: true, reset: true, off: true });
    state.running = true;
    expect(disabledIn(resolved(entries))).toEqual({ save: false, reset: false, off: true });
  });
});
