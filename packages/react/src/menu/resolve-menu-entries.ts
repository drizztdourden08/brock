/* @layer renderer-shell @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { MenuEntry, MenuEntryDef, MenuItem, MenuItemDef } from './menu.type';

const takeFlag = (hooked: boolean, flags: readonly boolean[], cursor: { at: number }): boolean =>
  hooked ? flags[cursor.at++] === true : false;

const stateOf = (entry: MenuItemDef, live: boolean, ticked: boolean): Pick<MenuItem, 'disabled' | 'checked'> => ({
  ...(entry.disabled === true || live ? { disabled: true } : {}),
  ...(entry.useChecked ? { checked: entry.checked === true || ticked } : {}),
});

const resolveMenuEntries = (entries: readonly MenuEntryDef[], flags: readonly boolean[], cursor: { at: number }, text: (value: Text) => string): MenuEntry[] =>
  entries.map((entry): MenuEntry => {
    if (entry === 'separator') return entry;
    const live = takeFlag(entry.useDisabled !== undefined, flags, cursor);
    const ticked = takeFlag(entry.useChecked !== undefined, flags, cursor);
    const { description, children: given, ...rest } = entry;
    const children = given && resolveMenuEntries(given, flags, cursor, text);
    return {
      ...rest,
      label: text(entry.label),
      ...(description === undefined ? {} : { description: text(description) }),
      ...stateOf(entry, live, ticked),
      ...(children ? { children } : {}),
    };
  });

export { resolveMenuEntries };
