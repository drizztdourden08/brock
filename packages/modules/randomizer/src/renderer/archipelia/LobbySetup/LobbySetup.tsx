/* @layer renderer-shell @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Field, Grid, SegmentedControl, Stack, TextInput } from '@drizztdourden08/tessera/primitives';
import { slotNameError } from '../../../archipelago';
import { useStreamerMode } from '../../streamer/behavior/useStreamerMode';
import { LOCATION_LABEL, LOCATION_OPTIONS, NAME_LABEL, NAME_PLACEHOLDER } from './LobbySetup.constants';
import type { LobbySetupProps } from './LobbySetup.type';
import { ConnectionSection } from './sub-components/ConnectionSection';
import { LobbyLine } from './sub-components/LobbyLine';
import { SeatField } from './sub-components/SeatField';
import './LobbySetup.css';

const LobbySetup = (props: LobbySetupProps) => {
  const text = useText();
  const { value, onChange, lobbies, lobby, access, disabled = false } = props;
  const { inputType } = useStreamerMode();
  const nameProblem = slotNameError(value.slotName);

  return (
    <Stack gap="md" className="lobby-setup">
      <SegmentedControl
        label={text(LOCATION_LABEL)} value={value.location} options={LOCATION_OPTIONS.map((option) => ({ ...option, label: text(option.label) }))} disabled={disabled}
        onChange={(location) => onChange({ location, joinToken: null, lobbyServer: null })}
      />
      <ConnectionSection value={value} onChange={onChange} lobbies={lobbies} lobby={lobby} access={access} disabled={disabled} />
      <LobbyLine state={lobby} />
      <Grid columns={2} gap="md">
        {lobby.kind === 'ok' && lobby.seats.length > 0 && (
          <SeatField seats={lobby.seats} picked={value.seat} onPick={(seat) => onChange({ seat })} disabled={disabled} />
        )}
        <Field label={text(NAME_LABEL)} error={nameProblem === null ? undefined : text(nameProblem)}>
          <TextInput
            type={inputType} value={value.slotName} spellCheck={false} placeholder={text(NAME_PLACEHOLDER)} disabled={disabled}
            onChange={(e) => onChange({ slotName: e.target.value })}
          />
        </Field>
      </Grid>
    </Stack>
  );
};

export { LobbySetup };
