/* @layer core @kind types */
import type { PlayServerMessage, PlayUploadKind, ServerMessage, UploadBegin, UploadChunk, UploadKind } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyProblem } from '../failure';
import type { PreparedFile } from '../join/prepared-join.type';
import type { LobbyEvent } from '../session/lobby-event.type';

type UploadLink<K> = {
  nextSeq: () => number;
  send: (message: (Omit<UploadBegin, 'kind'> & { kind: K }) | UploadChunk) => void;
};

type UploadEvent = Extract<LobbyEvent, { type: 'upload-progress' | 'upload-done' }>;

type UploaderDeps<K extends PlayUploadKind = UploadKind> = {
  link: UploadLink<K>;
  files: Map<string, PreparedFile<K>>;
  chunkBytes: number;
  emit: (event: UploadEvent) => void;
  fail: (problem: LobbyProblem) => void;
  onIdle: () => void;
};

type Uploader = {
  start: (queue: string[]) => void;
  handle: (message: ServerMessage | PlayServerMessage) => boolean;
  cancel: () => void;
};

type CurrentUpload<K extends PlayUploadKind = UploadKind> = { file: PreparedFile<K>; seq: number; attempt: number };

type UploadState<K extends PlayUploadKind = UploadKind> = {
  queue: string[];
  current: CurrentUpload<K> | null;
  cancelled: boolean;
};

export type { CurrentUpload, UploadState, Uploader, UploaderDeps };
