/* @layer renderer-shell @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { MsuLayerReport } from '../../../../types';
import { clock } from '../../../audition';
import { voiceCaptions } from './voice-captions';
import { shortName } from './short-name';
import { GAP_MODES } from './layer-meters.constants';
import type { FadeMeter, LayerMeterRow, LayerMeters, ReportedVoice, VoiceCaption } from '../PreviewReadout.type';

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

const fadeMeter = (fade: ReportedVoice['fade'], t: I18n['t']): FadeMeter | null => {
  if (fade === null) return null;
  const { kind, remainingSeconds, totalSeconds } = fade;
  return {
    kind,
    fill: totalSeconds > 0 ? clamp01(1 - remainingSeconds / totalSeconds) : 1,
    label: t(kind === 'in' ? 'msu:preview.fadeIn' : 'msu:preview.fadeOut', { seconds: remainingSeconds.toFixed(1) }),
  };
};

const timeLabel = (voice: ReportedVoice, t: I18n['t']): string => {
  const { positionSeconds, durationSeconds, loopSeconds } = voice;
  const position = clock(positionSeconds);
  const duration = clock(durationSeconds);
  return loopSeconds !== null && loopSeconds > 0 && loopSeconds < durationSeconds
    ? t('msu:preview.repeats', { position, duration, loop: clock(loopSeconds) })
    : `${position} / ${duration}`;
};

const voiceRow = (voice: ReportedVoice, index: number, named: VoiceCaption, t: I18n['t']): LayerMeterRow => {
  const { positionSeconds, durationSeconds, loopSeconds } = voice;
  const measured = durationSeconds > 0;
  const intro = loopSeconds !== null && loopSeconds > 0 && loopSeconds < durationSeconds;
  return {
    id: `voice-${index}`,
    kind: 'voice',
    caption: named.caption,
    title: named.title,
    fill: measured ? clamp01(positionSeconds / durationSeconds) : null,
    label: measured ? timeLabel(voice, t) : t('msu:preview.playing'),
    fade: fadeMeter(voice.fade, t),
    introFill: measured && intro ? clamp01(loopSeconds / durationSeconds) : null,
  };
};

const silentRow = (report: MsuLayerReport, t: I18n['t']): LayerMeterRow => ({
  id: 'voice-silent',
  kind: 'voice',
  caption: report.fileName === null ? '-' : shortName(report.fileName),
  title: report.fileName,
  fill: null,
  label: report.fileName === null ? t('msu:preview.idle') : t('msu:preview.ended'),
  fade: null,
});

const voiceRows = (report: MsuLayerReport, hasGap: boolean, t: I18n['t']): LayerMeterRow[] => {
  const captions = voiceCaptions(report.voices, t);
  if (report.voices.length > 0) {
    return report.voices.map((voice, index) => {
      const label = captions[index];
      if (label === undefined) throw new Error('voiceCaptions returned fewer captions than voices');
      return voiceRow(voice, index, label, t);
    });
  }
  return hasGap ? [] : [silentRow(report, t)];
};

const nextRow = (report: MsuLayerReport, hasGap: boolean, t: I18n['t']): LayerMeterRow | null => {
  const { nextEventInSeconds, waitSeconds, sounding } = report;
  const row = { id: 'next', kind: 'next' as const, caption: t('msu:preview.next'), title: null, fade: null };

  if (!hasGap) return null;
  if (nextEventInSeconds !== null) {
    return {
      ...row,
      fill: waitSeconds !== null && waitSeconds > 0 ? clamp01(1 - nextEventInSeconds / waitSeconds) : null,
      label: t('msu:preview.nextIn', { seconds: nextEventInSeconds.toFixed(1) }),
    };
  }
  if (sounding) return { ...row, fill: null, label: t('msu:preview.waiting') };
  return { ...row, fill: null, label: t('msu:preview.idle') };
};

const layerMeters = (report: MsuLayerReport, t: I18n['t']): LayerMeters => {
  const hasGap = GAP_MODES.includes(report.modeKind);
  return { voices: voiceRows(report, hasGap, t), next: nextRow(report, hasGap, t) };
};

export { layerMeters };
