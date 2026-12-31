/* @layer renderer-shell @kind logic */
import type { ProbeConfig } from '../../../archipelago';
import type { ArchipelagoGame } from '../../../contract/archipelago-game.type';
import { slotProbeConfig } from '../../../session/online/slot-probe-config';
import { socketFactoryOf } from '../../../session/online/socket-factory-of';
import { connectionAddress } from './connection-address';
import type { ConnectionForm } from './connection-form.type';

const probeConfigOf = <P, A>(form: ConnectionForm, ap: ArchipelagoGame<P, A> | undefined): ProbeConfig => {
  const url = connectionAddress(form);
  if (ap === undefined) return { url };
  const { slotName, password } = form;
  return slotName === '' ? { url, game: ap.name, ...socketFactoryOf(ap) } : slotProbeConfig(ap, { url, slotName, password });
};

export { probeConfigOf };
