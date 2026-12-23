/* @layer core @kind logic */
import type { Voice, VoiceOptions } from '../voice.type';
import { createFadePlan } from '../voice-parts/create-fade-plan';
import { fadeAt } from '../voice-parts/fade-at';
import { loopStartOf } from '../voice-parts/loop-start-of';
import { scheduleEnvelope } from '../voice-parts/schedule-envelope';
import { wireSource } from '../voice-parts/wire-source';
import { followContext } from './follow-context';
import { startElement } from './start-element';
import type { StreamedAudio } from './stream.type';

const createStreamVoice = (ctx: AudioContext, destination: AudioNode, audio: StreamedAudio, options: VoiceOptions): Voice => {
  const loopStart = loopStartOf(audio, options.loopSecondsOverride);
  const element = startElement(audio, loopStart, options);
  const source = ctx.createMediaElementSource(element);
  const envelope = wireSource(ctx, source, destination, options);
  const unfollow = followContext(ctx, element);

  const startedAt = ctx.currentTime;
  if (envelope) scheduleEnvelope(envelope.gain, startedAt, options);

  let stopped = false;
  const plan = createFadePlan(startedAt, options);

  const stop = (): void => {
    if (stopped) return;
    stopped = true;
    unfollow();
    element.onended = null;
    element.pause();
    element.removeAttribute('src');
    element.load();
    source.disconnect();
    envelope?.disconnect();
  };

  return {
    stop,
    offsetSeconds: () => element.currentTime,
    durationSeconds: audio.durationSeconds,
    loopSeconds: options.loop ? loopStart : null,
    fade: () => (stopped ? null : fadeAt(plan, ctx.currentTime)),
  };
};

export { createStreamVoice };
