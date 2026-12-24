/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RAW_LOG_TAIL = 20;
const LEAD_STEP_COUNT = 2;
const DEFAULT_RECORD_LINK_LABEL = msg('input:tester.report.recordLink');

export { DEFAULT_RECORD_LINK_LABEL, EMAIL_RE, LEAD_STEP_COUNT, RAW_LOG_TAIL };
