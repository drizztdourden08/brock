/* @layer renderer-shell @kind logic */
import type { ScreenTree } from './screen-tree.type';

const treeIds = (tree: ScreenTree): string[] =>
  [...tree.config.buckets.map((bucket) => bucket.id), ...tree.screens.map((screen) => screen.id), ...(tree.base ? [tree.base.id] : [])];

export { treeIds };
