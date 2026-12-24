/* @layer renderer-shell @kind component */
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const InstructionsPanel = () => {
  const text = useText();
  return (
    <Box as="details" className="hid-cal__step hid-cal__instructions" open>
      <Box as="summary" className="hid-cal__step-title">{text(msg('input:tester.hid.howTo'))}</Box>
      <Box as="ol" className="hid-cal__instructions-list">
        <Box as="li">{text(msg('input:tester.hid.howWatch'))}</Box>
        <Box as="li">
          {text(msg('input:tester.hid.howNoise'))}{' '}
          <Text as="strong" className="hid-cal__instructions-hl">{text(msg('input:tester.hid.howClickExclude'))}</Text>{' '}
          {text(msg('input:tester.hid.howSoSkips'))}
        </Box>
        <Box as="li">
          {text(msg('input:tester.hid.howBind'))}{' '}
          <Text as="strong" className="hid-cal__instructions-hl--warn">{text(msg('input:tester.hid.howConflict'))}</Text>
          {text(msg('input:tester.hid.howExcludeFirst'))}
        </Box>
        <Box as="li">{text(msg('input:tester.hid.howConfirm'))}</Box>
        <Box as="li">
          {text(msg('input:tester.hid.howRetry'))}{' '}
          <Text as="strong" className="hid-cal__instructions-hl--warn">{text(msg('input:tester.hid.howTriggers'))}</Text>
          {text(msg('input:tester.hid.howMisread'))}
        </Box>
      </Box>
      <Box className="hid-cal__instructions-alert">{text(msg('input:tester.hid.howAlert'))}</Box>
    </Box>
  );
};

export { InstructionsPanel };
