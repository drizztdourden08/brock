/* @layer core @kind logic */
import { isStreamed } from './is-streamed';
import type { TrackAudio } from './stream.type';

const releaseAudio = (audio: TrackAudio): void => {
  if (isStreamed(audio)) URL.revokeObjectURL(audio.url);
};

export { releaseAudio };
