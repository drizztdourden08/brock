/* @layer core @kind constants */
import type { PlayState } from './play-state.type';

const FRESH_RUN = {
  start: null,
  progress: null,
  generationFailure: null,
  started: null,
  room: null,
  standings: [],
  results: null,
  result: null,
} satisfies Partial<PlayState>;

export { FRESH_RUN };
