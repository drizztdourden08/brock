/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { englishText } from '../../text/english-text';
import type { ForeignItem } from '../applier/foreign-item.type';
import type { OnlineParts } from './online-parts.type';

const foreignOf = <P, A>({ run, late }: OnlineParts<P, A>, locationKey: string): ForeignItem | undefined => {
  const entry = run.entriesByKey.get(locationKey);
  if (entry === undefined || entry.player === run.scouted?.slot) return undefined;
  const owner = late.client().status().players.find((player) => player.slot === entry.player);
  return {
    itemName: entry.itemName,
    playerName: owner?.name ?? englishText(msg('randomizer:name.player', { slot: String(entry.player) })),
    gameName: entry.gameName,
    flags: entry.flags,
  };
};

export { foreignOf };
