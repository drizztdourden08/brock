/* @layer electron-main @kind types */
import type { WatchRegistry } from './watch-registry.type';

interface KeptWatch {
  registry: WatchRegistry;
  root: string;
  live: () => boolean;
  stop: () => void;
  path: string;
}

export type { KeptWatch };
