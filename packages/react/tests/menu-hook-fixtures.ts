/* @layer renderer-shell @kind test */
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { MenuEntry, MenuItem } from '../src/menu/menu.type';
import { useMenuHooks } from '../src/menu/useMenuHooks';

const noop = (): void => undefined;

const entryOf = (entries: readonly MenuEntry[], key: string): MenuItem | undefined =>
  entries.find((entry): entry is MenuItem => entry !== 'separator' && entry.key === key);

const resolved = (entries: readonly MenuEntry[]): MenuEntry[] => {
  const found: { menu: MenuEntry[] } = { menu: [] };
  const Probe = () => {
    found.menu = useMenuHooks(entries);
    return null;
  };
  renderToStaticMarkup(createElement(Probe));
  return found.menu;
};

export { entryOf, noop, resolved };
