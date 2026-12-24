/* @layer renderer-shell @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { MsuLayerReport } from '../../../types';
import { clock } from '../../audition/clock';
import { NONE } from '../MusicDebuggerWidget.constants';
import { GAP_MODES } from './layer-slot.constants';
import type { Reading } from './layer-slot.type';
import type { LayerSlotView } from '../MusicDebuggerWidget.type';

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

const emptySlot = (name: string = NONE, title = ''): LayerSlotView => ({
  empty: true, sounding: false, name, mode: '', fill: 0, label: NONE, flag: '', title,
});

const fadeFlag = (voice: MsuLayerReport['voices'][number], t: I18n['t']): string =>
  (voice.fade === null ? '' : t('msu:debugger.fade', { kind: voice.fade.kind, seconds: voice.fade.remainingSeconds.toFixed(1) }));

const flagOf = (report: MsuLayerReport, t: I18n['t']): string => {
  const [first] = report.voices;
  if (first !== undefined && first.fade !== null) return fadeFlag(first, t);
  return report.voices.length > 1 ? `x${report.voices.length}` : '';
};

const voiceReading = (report: MsuLayerReport, t: I18n['t']): Reading | null => {
  const [first] = report.voices;
  if (first === undefined) return null;
  if (first.durationSeconds <= 0) return { fill: 0, label: t('msu:debugger.playing') };
  return {
    fill: clamp01(first.positionSeconds / first.durationSeconds),
    label: `${clock(first.positionSeconds)}/${clock(first.durationSeconds)}`,
  };
};

const gapReading = (report: MsuLayerReport, t: I18n['t']): Reading => {
  const { nextEventInSeconds, waitSeconds, sounding } = report;
  if (nextEventInSeconds !== null) {
    const fill = waitSeconds !== null && waitSeconds > 0 ? clamp01(1 - nextEventInSeconds / waitSeconds) : 0;
    return { fill, label: t('msu:debugger.next', { seconds: nextEventInSeconds.toFixed(1) }) };
  }
  return { fill: 0, label: sounding ? t('msu:debugger.waiting') : t('msu:debugger.idle') };
};

const reading = (report: MsuLayerReport, t: I18n['t']): Reading => {
  const voice = voiceReading(report, t);
  if (voice !== null) return voice;
  if (GAP_MODES.includes(report.modeKind)) return gapReading(report, t);
  return { fill: 0, label: report.fileName === null ? t('msu:debugger.idle') : t('msu:debugger.ended') };
};

const fileNamesOf = (report: MsuLayerReport): string[] => {
  if (report.voices.length > 0) return report.voices.map((voice) => voice.fileName ?? NONE);
  return report.fileName === null ? [] : [report.fileName];
};

const titleOf = (report: MsuLayerReport): string => [report.layerName, ...fileNamesOf(report)].join(', ');

const layerSlot = (report: MsuLayerReport, t: I18n['t']): LayerSlotView => ({
  empty: false,
  sounding: report.sounding,
  name: report.layerName,
  mode: report.modeKind,
  ...reading(report, t),
  flag: flagOf(report, t),
  title: titleOf(report),
});

const overflowSlot = (hidden: number, t: I18n['t']): LayerSlotView =>
  emptySlot(t('msu:debugger.moreLayers', { count: hidden }));

const layerSlots = (layers: MsuLayerReport[], count: number, t: I18n['t']): LayerSlotView[] => {
  const overflow = layers.length > count;
  const shown = overflow ? layers.slice(0, count - 1) : layers;
  const slots = shown.map((report) => layerSlot(report, t));
  if (overflow) slots.push(overflowSlot(layers.length - shown.length, t));
  while (slots.length < count) slots.push(emptySlot());
  return slots;
};

export { layerSlots };
