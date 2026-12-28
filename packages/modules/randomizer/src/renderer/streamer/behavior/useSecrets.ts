/* @layer renderer-shell @kind hook */
import { useMemo } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { useLobbyStatusStore } from '../../archipelia/store/useLobbyStatusStore';
import { useRandomizerSession } from '../../hooks/behavior/useRandomizerSession';
import { useNetworkStatus } from '../../online/hooks/behavior/useNetworkStatus';
import { secretsOf } from '../secrets-of';

const useSecrets = (): readonly string[] => {
  const profile = useProfilesStore((state) => state.active);
  const membership = useLobbyStatusStore((state) => (profile ? state.members[profile.id] : undefined));
  const seedName = useNetworkStatus()?.server.seedName;
  const rolledSeed = useRandomizerSession().summary?.seed;
  const config = profile?.randomizer;

  return useMemo(() => secretsOf({
    seeds: [config?.seed, seedName, rolledSeed],
    servers: [config?.serverUrl, config?.fallbackServerUrl, membership?.server],
    names: [config?.slotName, membership?.lobbyName, membership?.lobby.code, membership?.lobby.joinToken],
  }), [config, membership, seedName, rolledSeed]);
};

export { useSecrets };
