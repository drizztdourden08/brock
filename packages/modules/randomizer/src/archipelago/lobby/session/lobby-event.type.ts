/* @layer core @kind types */
import type { LobbyState, MemberAdmission, Welcome } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyInfo } from '../info';
import type { ConnectionEvent } from './connection-event.type';
import type { LobbyProgress, UploadProgress } from './lobby-state.type';
import type { RoomEvent } from './room-event.type';

type LobbyEvent =
  | { type: 'info'; info: LobbyInfo }
  | { type: 'connected'; url: string }
  | { type: 'welcome'; welcome: Welcome; uploads: UploadProgress[] }
  | { type: 'upload-progress'; sha256: string; sent: number }
  | { type: 'upload-done'; sha256: string }
  | { type: 'slots-ok'; uploads: UploadProgress[] }
  | { type: 'admission'; state: MemberAdmission; reason: string | null }
  | { type: 'lobby-state'; lobbyState: LobbyState }
  | { type: 'ready'; ready: boolean }
  | { type: 'progress'; progress: LobbyProgress }
  | RoomEvent
  | ConnectionEvent;

export type { LobbyEvent };
