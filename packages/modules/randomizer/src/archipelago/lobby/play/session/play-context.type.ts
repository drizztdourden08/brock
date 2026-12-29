/* @layer core @kind types */
import type { PlayClientMessage, RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { ListenerSet } from '../../../client/listener-set.type';
import type { Reconnector } from '../../../reconnect/reconnector.type';
import type { CreateSocket } from '../../../socket/socket-link.type';
import type { LinkDownload } from '../../files/download.type';
import type { PreparedFile } from '../../join/prepared-join.type';
import type { LobbyLink } from '../../link/lobby-link.type';
import type { Uploader } from '../../upload/uploader.type';
import type { PlayJoinConfig, PlayJoinDeps } from '../join/play-config.type';
import type { OutboxMessage } from '../outbox/outbox.type';
import type { ProgressGate } from '../reports/progress-gate.type';
import type { PlayEvent } from './play-event.type';
import type { PlayState } from './play-state.type';

type PlayWire = {
  welcomed: boolean;
  nonce: string | null;
  proofDue: boolean;
  chunkBytes: number;
  bestTrip: number;
  pingTimers: ReturnType<typeof setTimeout>[];
  relayBytes: number;
  relayAt: number;
  liveSentAt: number[];
  pictureAt: number;
};

type PlayCtx = {
  config: PlayJoinConfig;
  deps: PlayJoinDeps;
  createSocket: CreateSocket;
  now: () => number;
  maxReconnects: number;
  setupFile: PreparedFile<'setup'> | null;
  setupRun: number;
  state: PlayState;
  listeners: ListenerSet<[PlayEvent, PlayState]>;
  link: LobbyLink<PlayClientMessage> | null;
  wire: PlayWire;
  outbox: OutboxMessage[];
  resultReport: RaceReport | null;
  tail: Promise<void>;
  counter: number;
  progress: ProgressGate;
  uploader: Uploader | null;
  downloads: Map<number, LinkDownload>;
  reconnector: Reconnector;
  attempts: number;
  leaving: boolean;
  finished: boolean;
  settle: (state: PlayState) => void;
};

export type { PlayCtx, PlayWire };
