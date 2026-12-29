/* @layer core @kind logic */
import type { PlayClock, PlayStart } from '../session/play-state.type';

const localStart = (start: PlayStart, clock: PlayClock | null): PlayStart => ({
  ...start,
  localAt: start.at - (clock?.offset ?? 0),
});

export { localStart };
