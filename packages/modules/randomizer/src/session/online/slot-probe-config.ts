/* @layer core @kind logic */
import type { OnlineConnection, ProbeConfig } from '../../archipelago';
import type { ArchipelagoGame } from '../../contract/archipelago-game.type';
import { socketFactoryOf } from './socket-factory-of';

const slotProbeConfig = <P, A>(
  ap: ArchipelagoGame<P, A>,
  { url, slotName, password }: Pick<OnlineConnection, 'url' | 'slotName' | 'password'>,
): ProbeConfig => ({
  url,
  game: ap.name,
  ...socketFactoryOf(ap),
  slot: { slotName, password, read: (slotData) => ap.slot(slotData) },
});

export { slotProbeConfig };
