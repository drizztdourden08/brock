/* @layer renderer-shell @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { PasswordInput } from '@drizztdourden08/tessera/composites';
import { Button, Field, Grid, Inline, Stack, Text, TextInput, Toggle } from '@drizztdourden08/tessera/primitives';
import { useStreamerMode } from '../../../streamer/behavior/useStreamerMode';
import { maskLine } from '../../../streamer/mask-line';
import { secretsOf } from '../../../streamer/secrets-of';
import { HIDDEN_TEXT } from '../../../streamer/streamer-mode.constants';
import { textPatch } from '../behavior/text-patch';
import { useServerCheck } from '../behavior/useServerCheck';
import { CONNECTION_TEXT, CONNECTION_TEXT_FIELDS } from './ServerFields.constants';
import type { ServerFieldsProps } from './ServerFields.type';

const ServerFields = ({ value, onChange }: ServerFieldsProps) => {
  const text = useText();
  const { hidden, inputType } = useStreamerMode();
  const { checking, answer, check } = useServerCheck(value);
  const shown = (line: string): string =>
    (hidden ? maskLine(line, secretsOf({ seeds: [], servers: [value.host], names: [value.slotName] }), text(HIDDEN_TEXT)) : line);
  return (
    <Stack gap="md">
      <Grid columns={2} gap="md">
        {CONNECTION_TEXT_FIELDS.map((key) => (
          <Field key={key} label={text(CONNECTION_TEXT[key])}>
            <TextInput type={inputType} value={value[key]} onChange={(e) => onChange(textPatch(key, e.target.value))} />
          </Field>
        ))}
        <Field label={text(CONNECTION_TEXT.password)}>
          <PasswordInput value={value.password} onChange={(password) => onChange({ password })} />
        </Field>
      </Grid>
      <Toggle label={text(CONNECTION_TEXT.deathLink)} checked={value.deathLink} onChange={(deathLink) => onChange({ deathLink })} />
      <Inline gap="sm" align="center" wrap>
        <Button variant="secondary" size="sm" onClick={check} loading={checking} disabled={checking}>
          {text(CONNECTION_TEXT.check)}
        </Button>
        {answer !== null && (
          <Text variant="caption" role="status" tone={answer.ok ? undefined : 'danger'}>{shown(text(answer.message))}</Text>
        )}
      </Inline>
    </Stack>
  );
};

export { ServerFields };
