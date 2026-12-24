/* @layer renderer-shell @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import type { IntroStepProps } from './diagnostics-steps.type';
import { HoldStatusLine } from './HoldStatusLine';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const IntroStep = (props: IntroStepProps) => {
  const text = useText();
  const { releaseStatus } = props;

  return (
    <>
      <Text as="p">
        {text(msg('input:tester.wizard.intro'))}
      </Text>
      <HoldStatusLine
        status={releaseStatus}
        pendingText={text(msg('input:tester.wizard.releasingHold'))}
        doneText={text(msg('input:tester.wizard.holdDropped'))}
        errorText={text(msg('input:tester.wizard.releaseErrorLater'))}
      />
    </>
  );
};

export { IntroStep };
