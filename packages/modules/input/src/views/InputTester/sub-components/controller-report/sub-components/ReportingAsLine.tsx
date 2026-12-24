/* @layer renderer-shell @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import type { ReportIdentity } from '../controller-report.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';
import './ReportingAsLine.css';

const ReportingAsLine = (props: ReportIdentity) => {
  const text = useText();
  const { displayName, githubHandle } = props;
  const who = githubHandle ? `${displayName} (@${githubHandle})` : displayName;

  return (
    <Text as="p" className="reporting-as">
      <Text as="span" tone="faint" className="reporting-as__label">{text(msg('input:tester.report.reportingAs'))}</Text>
      <Text as="span" className="reporting-as__who">{who}</Text>
    </Text>
  );
};

export { ReportingAsLine };
