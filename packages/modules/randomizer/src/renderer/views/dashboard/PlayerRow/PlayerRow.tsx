/* @layer renderer-shell @kind component */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { StatRow, Status } from '@drizztdourden08/tessera/primitives';
import { useStreamerMode } from '../../../streamer/behavior/useStreamerMode';
import type { PlayerRowProps } from './PlayerRow.type';

const PlayerRow = ({ player }: PlayerRowProps) => {
  const { masked } = useStreamerMode();
  const ownName = useProfilesStore((state) => state.active?.randomizer?.slotName);
  const name = player.name === ownName ? masked(player.name) : player.name;

  return (
    <StatRow
      label={player.game === '' ? name : `${name} (${player.game})`}
      value={<Status tone={player.online ? 'success' : 'neutral'} dot>{player.status}</Status>}
    />
  );
};

export { PlayerRow };
