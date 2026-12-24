/* @layer renderer-shell @kind constants */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { StatusTone } from '@drizztdourden08/tessera/primitives';
import type { WidgetMeta } from '@drizztdourden08/brock-react';
import type { MsuDebugOwner } from '../../types';

const OWNER_LABELS: Record<MsuDebugOwner, Message> = {
  pack: msg('msu:debugger.owner.pack'), chip: msg('msu:debugger.owner.chip'), skipped: msg('msu:debugger.owner.skipped'),
};
const OWNER_VARIANTS: Record<MsuDebugOwner, StatusTone> = {
  pack: 'success', chip: 'warning', skipped: 'neutral',
};

const NONE = '-';

const MUSIC_DEBUGGER_META: WidgetMeta = {
  label: msg('msu:debugger.label'),
  padding: 'none',
  icon: 'headphones',
  order: 8,
  defaultSide: 'right',
  defaultDockedSize: 420,
  defaultFloatingSize: { width: 420, height: 560 },
  context: 'game',
  devOnly: true,
};

export { MUSIC_DEBUGGER_META, NONE, OWNER_LABELS, OWNER_VARIANTS };
