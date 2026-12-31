/* @layer renderer-shell @kind constants */
import { useJobTitleBarAction } from '../../../jobs/useJobTitleBarAction';
import type { TitleBarActionSource } from '../../../modules/renderer-module.type';
import { STANDARD_TITLE_BAR_ACTIONS } from '../../../overlays/standard-title-bar-actions.constants';

const STANDARD: readonly TitleBarActionSource[] = [...STANDARD_TITLE_BAR_ACTIONS, useJobTitleBarAction];

export { STANDARD };
