/* @layer renderer-shell @kind constants */
import type { FlashStatus } from '../hooks/flash-status.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';

const COPY_LABEL: Record<FlashStatus, Text> = { idle: msg('input:tester.common.copyJson'), ok: msg('input:tester.common.copied'), error: msg('input:tester.common.failed') };

const SAVE_LABEL: Record<FlashStatus, Text> = { idle: msg('input:tester.hid.saveFolder'), ok: msg('input:tester.common.saved'), error: msg('input:tester.common.failed') };

export { COPY_LABEL, SAVE_LABEL };
