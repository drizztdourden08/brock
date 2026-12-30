/* @layer renderer-shell @kind logic */
import type { Profile } from '@drizztdourden08/brock-core';
import { loadProfile } from '@drizztdourden08/brock-react';
import { queueProfileChange } from '../archipelia/watch/queue-profile-change';

const takeLobbyChanges = (profile: Profile): Promise<void> =>
  queueProfileChange(profile.id, async () => {
    const stored = await loadProfile(profile.id);
    if (stored?.randomizer) profile.randomizer = stored.randomizer;
  });

export { takeLobbyChanges };
