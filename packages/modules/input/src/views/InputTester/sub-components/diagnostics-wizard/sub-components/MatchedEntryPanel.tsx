/* @layer renderer-shell @kind component */
import { Status, Card, Text } from '@drizztdourden08/tessera/primitives';
import type { MatchedEntryPanelProps } from './diagnostics-steps.type';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { useText } from '@drizztdourden08/brock-react';

const MatchedEntryPanel = (props: MatchedEntryPanelProps) => {
  const text = useText();
  const { entry, name, mapping, profile } = props;
  const isGeneric = profile?.family === 'generic';

  return (
    <Card>
      <Text as="p"><Text as="strong">{name}</Text> ({entry.busType})</Text>
      <Text as="p" className="diagnostics-wizard__matched-mapping">
        {mapping ?? text(msg('input:tester.wizard.noMapping'))}
      </Text>
      <Text as="p">
        {text(msg('input:tester.wizard.profile'))} <Text as="strong">{profile?.name ?? text(msg('input:tester.wizard.noProfile'))}</Text>
        {isGeneric && <Status tone="warning">{text(msg('input:tester.wizard.genericLayout'))}</Status>}
      </Text>
      {!entry.hasByteCapability && (
        <Text as="p" className="diagnostics-wizard__pos-warning">
          {text(msg('input:tester.wizard.notHid'))}
        </Text>
      )}
    </Card>
  );
};

export { MatchedEntryPanel };
