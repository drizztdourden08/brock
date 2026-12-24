/* @layer renderer-shell @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const IntroStep = () => {
  const text = useText();
  return (
    <>
      <Text as="p">{text(msg('input:tester.report.introSteps'))}</Text>
      <Text as="p">{text(msg('input:tester.report.introContents'))}</Text>
    </>
  );
};

export { IntroStep };
