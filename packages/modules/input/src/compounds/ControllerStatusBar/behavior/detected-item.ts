/* @layer renderer-shell @kind logic */
import { DETECTED_ICON, DETECTED_LABEL, NOT_DETECTED_LABEL } from '../ControllerStatusBar.constants';
import type { StatusItemModel } from '../ControllerStatusBar.type';

const detectedItem = (detected: boolean | undefined): StatusItemModel | null =>
  (detected === undefined ? null : { icon: DETECTED_ICON, label: detected ? DETECTED_LABEL : NOT_DETECTED_LABEL, tone: detected ? 'success' : 'neutral', dim: !detected });

export { detectedItem };
