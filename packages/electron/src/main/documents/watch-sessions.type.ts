/* @layer electron-main @kind types */
import type { WebContents } from 'electron';
import type { DocumentWatchListener } from '@drizztdourden08/brock-core/platform';

type WatchStart = (listener: DocumentWatchListener) => Promise<() => void>;

interface WatchSessions {
  open: (sender: WebContents, id: unknown, start: WatchStart) => Promise<void>;
  close: (sender: WebContents, id: unknown) => void;
}

export type { WatchSessions, WatchStart };
