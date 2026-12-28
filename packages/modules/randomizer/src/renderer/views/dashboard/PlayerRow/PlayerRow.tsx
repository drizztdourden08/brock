/* @layer renderer-shell @kind component */
import { StatRow, Status } from '@drizztdourden08/tessera/primitives';
import { useStreamerMode } from '../../../streamer/behavior/useStreamerMode';
import type { PlayerRowProps } from './PlayerRow.type';

const PlayerRow = ({ player }: PlayerRowProps) => {
  const { masked } = useStreamerMode();
  const name = masked(player.name);

  return (
    <StatRow
      label={player.game === '' ? name : `${name} (${player.game})`}
      value={<Status tone={player.online ? 'success' : 'neutral'} dot>{player.status}</Status>}
    />
  );
};

export { PlayerRow };
