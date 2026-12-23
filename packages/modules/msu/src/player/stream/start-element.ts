/* @layer core @kind logic */
import type { VoiceOptions } from '../voice.type';
import { playElement } from './play-element';
import type { StreamedAudio } from './stream.type';

const startElement = (audio: StreamedAudio, loopStart: number, options: VoiceOptions): HTMLAudioElement => {
  const { loop, offsetSeconds = 0, onEnded } = options;
  const element = new Audio(audio.url);
  element.preload = 'auto';
  element.loop = loop && loopStart === 0;
  element.currentTime = Math.min(offsetSeconds, audio.durationSeconds);
  element.onended = loop
    ? () => {
      element.currentTime = loopStart;
      playElement(element);
    }
    : onEnded ?? null;
  playElement(element);
  return element;
};

export { startElement };
