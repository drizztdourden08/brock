/* @layer core @kind constants */
import { onFileChunk } from '../../files/on-file-chunk';
import { onFileDone } from '../../files/on-file-done';
import { onBuildChallenge } from '../build/on-build-challenge';
import { onTimePong } from '../clock/on-time-pong';
import { onLiveFrame } from '../live/on-live-frame';
import { onPictureShow } from '../picture/on-picture-show';
import { onRelayMessage } from '../relay/on-relay-message';
import { onSetup } from '../setup/on-setup';
import { onEventEntry } from '../table/on-event-entry';
import { onEventTable } from '../table/on-event-table';
import { onTableState } from '../table/on-table-state';
import { emitPlayEvent } from './emit-play-event';
import { onPlayAdmission } from './on-play-admission';
import { onPlayError } from './on-play-error';
import { onPlayLobbyState } from './on-play-lobby-state';
import { onPlayWelcome } from './on-play-welcome';
import { onRaceStart } from './on-race-start';
import type { PlayHandlers } from './play-handlers.type';

const PLAY_HANDLERS: PlayHandlers = {
  welcome: onPlayWelcome,
  error: onPlayError,
  admission: onPlayAdmission,
  'lobby.state': onPlayLobbyState,
  'lobby.setup': onSetup,
  'lobby.progress': (ctx, { phase, step, fraction }) =>
    emitPlayEvent(ctx, { type: 'progress', progress: { phase, step, fraction } }),
  'lobby.started': (ctx, { seed, engine, room, slots }) =>
    emitPlayEvent(ctx, { type: 'started', started: { seed, engine, room, slots } }),
  'lobby.failed': (ctx, { stage, message }) => emitPlayEvent(ctx, { type: 'generation-failed', stage, message }),
  'room.status': (ctx, { state, address }) => emitPlayEvent(ctx, { type: 'room', state, address: address ?? null }),
  'race.start': onRaceStart,
  'race.standings': (ctx, standings) => emitPlayEvent(ctx, { type: 'standings', standings }),
  'race.results': (ctx, results) => emitPlayEvent(ctx, { type: 'results', results }),
  'round.state': (ctx, round) => emitPlayEvent(ctx, { type: 'round', round }),
  'round.results': (ctx, results) => emitPlayEvent(ctx, { type: 'round-results', results }),
  'place.found': (ctx, found) => emitPlayEvent(ctx, { type: 'place-found', found }),
  'table.state': onTableState,
  'event.table': onEventTable,
  'event.entry': onEventEntry,
  'relay.message': onRelayMessage,
  'live.frame': onLiveFrame,
  'picture.show': onPictureShow,
  'time.pong': onTimePong,
  'build.challenge': onBuildChallenge,
  'file.chunk': onFileChunk,
  'file.done': (ctx, message) => {
    void onFileDone(ctx, message);
  },
};

export { PLAY_HANDLERS };
