/* @layer renderer-shell @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { MsuLayer } from '../../../../types';

const isLegalCrossfade = (seconds: number | undefined, max: number): boolean =>
  seconds === undefined
  || (Number.isFinite(seconds) && seconds >= 0 && seconds <= max);

const validateLayers = (layers: MsuLayer[], max: number, t: I18n['t']): string | null => {
  for (const layer of layers) {
    const name = layer.name.trim() || t('msu:layer.unnamed');
    if (layer.files.length === 0) return t('msu:layer.noAudioFiles', { name });
    if (layer.mode.kind === 'loop' && !isLegalCrossfade(layer.mode.crossfadeSeconds, max)) {
      return t('msu:layer.crossfadeRange', { name, max });
    }
    if (layer.mode.kind === 'random' && layer.mode.minDelaySeconds > layer.mode.maxDelaySeconds) {
      return t('msu:layer.gapOrder', { name });
    }
    if (layer.mode.kind === 'interval' && layer.mode.atSeconds.length === 0) {
      return t('msu:layer.intervalEmpty', { name });
    }
  }
  return null;
};

export { validateLayers };
