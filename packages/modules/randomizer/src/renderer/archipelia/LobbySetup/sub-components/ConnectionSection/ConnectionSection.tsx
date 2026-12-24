/* @layer renderer-shell @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Field, Flex, SectionHeader, Stack } from '@drizztdourden08/tessera/primitives';
import { connectModeOf } from '../../../lobby-setup';
import { ConnectMode } from '../ConnectMode';
import { LobbyCodeField } from '../LobbyCodeField';
import { LobbyRows } from '../LobbyRows';
import { NetworkWarning } from '../NetworkWarning';
import { RefreshButton } from '../RefreshButton';
import { RemoteAddress } from '../RemoteAddress';
import { ADDRESS_LABEL, CONNECTION_TITLE } from './ConnectionSection.constants';
import type { ConnectionSectionProps } from './ConnectionSection.type';

const ConnectionSection = ({ value, onChange, lobbies, lobby, access, disabled }: ConnectionSectionProps) => {
  const text = useText();
  const mode = connectModeOf(value);

  return (
    <Stack gap="sm">
      <SectionHeader
        title={text(CONNECTION_TITLE)}
        level={4}
        action={(
          <Flex gap="sm" align="center">
            {mode === 'auto' && access && <RefreshButton access={access} disabled={disabled} />}
            <ConnectMode mode={mode} location={value.location} disabled={disabled} onChange={(connect) => onChange({ connect })} />
          </Flex>
        )}
      />
      {mode === 'auto' ? (
        <>
          <LobbyRows
            lobbies={lobbies}
            picked={value.joinToken}
            disabled={disabled}
            onPick={(row) => onChange({ joinToken: row.id, lobbyServer: row.address })}
          />
          {access?.blocked && <NetworkWarning onAllow={access.onAllow} />}
        </>
      ) : (
        <>
          <Field label={text(ADDRESS_LABEL)}>
            <RemoteAddress value={value.address} disabled={disabled} onChange={(address) => onChange({ address })} />
          </Field>
          <LobbyCodeField
            value={value.code} error={lobby.kind === 'error' ? text(lobby.text) : undefined} disabled={disabled}
            onChange={(code) => onChange({ code })}
          />
        </>
      )}
    </Stack>
  );
};

export { ConnectionSection };
