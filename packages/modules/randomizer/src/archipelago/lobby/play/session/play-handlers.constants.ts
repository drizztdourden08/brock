/* @layer core @kind constants */
import { onFileChunk } from '../../files/on-file-chunk';
import { onFileDone } from '../../files/on-file-done';
import { onBuildChallenge } from '../build/on-build-challenge';
import { onTimePong } from '../clock/on-time-pong';
import { onSetup } from '../setup/on-setup';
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
  'race.start': onRaceStart,
  'race.standings': (ctx, standings) => emitPlayEvent(ctx, { type: 'standings', standings }),
  'race.results': (ctx, results) => emitPlayEvent(ctx, { type: 'results', results }),
  'time.pong': onTimePong,
  'build.challenge': onBuildChallenge,
  'file.chunk': onFileChunk,
  'file.done': (ctx, message) => {
    void onFileDone(ctx, message);
  },
};

export { PLAY_HANDLERS };
