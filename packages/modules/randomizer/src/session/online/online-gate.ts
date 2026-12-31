/* @layer core @kind logic */
import { probeServer } from '../../archipelago';
import { englishText } from '../../text/english-text';
import type { BlockedBoot } from '../store/blocked-boot.type';
import type { PendingBoot } from '../store/pending-boot.type';
import { onlineBlockedReason } from './online-blocked-reason';
import { onlineConnectionOf } from './online-connection-of';
import type { OnlineGateRequest } from './online-gate-request.type';
import { ONLINE_KIND } from './online-session.constants';
import { slotProbeConfig } from './slot-probe-config';

const onlineGate = async <P, A>({ ap, profileId, config, log }: OnlineGateRequest<P, A>): Promise<PendingBoot | BlockedBoot | null> => {
  const reason = onlineBlockedReason(ap, config);
  const connection = onlineConnectionOf(config);
  if (reason !== null || connection === null) {
    log(`[Boot] Online start blocked: ${reason === null ? 'no server address' : englishText(reason)}`, 'warn');
    return null;
  }
  const probe = await probeServer(slotProbeConfig(ap, connection));
  if (!probe.ok && probe.refused === true) {
    log(`[Boot] Online start blocked: ${englishText(probe.reason)}`, 'warn');
    return { blocked: probe.reason };
  }
  if (probe.ok) log(`[Boot] Gate passed: server answered at ${probe.url ?? connection.url}`);
  else log(`[Boot] Server check failed (${englishText(probe.reason)}); starting anyway`, 'warn');
  return { profileId, mode: ONLINE_KIND, config };
};

export { onlineGate };
