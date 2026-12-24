/* @layer renderer-shell @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import type { RawCaptureFailureReason } from '../../../../../capture.type';
import { REASON_TEXT } from './RawAvailabilityNotice.constants';
import type { RawAvailabilityNoticeProps } from './RawAvailabilityNotice.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './RawAvailabilityNotice.css';

const RawAvailabilityNotice = (props: RawAvailabilityNoticeProps) => {
  const text = useText();
  const { available, reason } = props;

  return (
    <Box className="hid-cal__raw-notice">
      {available
        ? text(msg('input:tester.hid.rawAvailable'))
        : `${text(msg('input:tester.hid.noRaw'))} ${text(reason && reason in REASON_TEXT ? REASON_TEXT[reason as RawCaptureFailureReason] : msg('input:tester.hid.reasonUnknown'))}`}
    </Box>
  );
};

export { RawAvailabilityNotice };
