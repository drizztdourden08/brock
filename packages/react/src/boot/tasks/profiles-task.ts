/* @layer renderer-shell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { fallbackText } from '../../i18n/fallback-text';
import { getAppLog } from '../../log/get-app-log';
import { instanceProfile } from '../../host/instance-profile';
import { nav } from '../../navigation/nav';
import { useProfilesStore } from '../../stores/useProfilesStore';
import { PROFILES_SCREEN } from '../../app/BrockApp/BrockApp.constants';
import { DEFAULT_PROFILE_NAME } from '../../stores/profiles.constants';
import type { RendererBootTask } from '../renderer-boot.type';

const openPicker = (reason: Text): Text => {
  nav.open(PROFILES_SCREEN);
  return reason;
};

const createFirst = async (name: string, key: 'brock-app:boot.profiles.initial' | 'brock-app:boot.profiles.single'): Promise<Text> => {
  const store = useProfilesStore.getState();
  const profile = await store.create({ name });
  store.setActive(profile);
  return msg(key, { name: profile.name });
};

const noProfile = (initialProfile: string | undefined): Promise<Text> | Text =>
  initialProfile === undefined ? openPicker(msg('brock-app:boot.profiles.none')) : createFirst(initialProfile, 'brock-app:boot.profiles.initial');

const pickProfile = async (initialProfile: string | undefined): Promise<Text> => {
  const store = useProfilesStore.getState();
  const profiles = await store.refresh();
  const { lastProfileId } = useProfilesStore.getState();
  const wanted = instanceProfile();

  if (wanted !== null) {
    const pinned = profiles.find((p) => p.id === wanted) ?? profiles.find((p) => p.name === wanted);
    if (!pinned) {
      getAppLog().error(`Instance profile "${wanted}" not found`);
      return openPicker(msg('brock-app:boot.profiles.not-found', { name: wanted }));
    }
    store.setActive(pinned);
    return msg('brock-app:boot.profiles.instance', { name: pinned.name });
  }

  const [first] = profiles;
  if (first === undefined) return noProfile(initialProfile);
  if (profiles.length === 1) {
    store.setActive(first);
    return msg('brock-app:boot.profiles.only', { name: first.name });
  }
  const last = lastProfileId ? profiles.find((p) => p.id === lastProfileId) : undefined;
  if (!last) return openPicker(msg('brock-app:boot.profiles.choose', { count: profiles.length }));
  store.setActive(last);
  return msg('brock-app:boot.profiles.resuming', { name: last.name });
};

const implicitProfile = async (): Promise<Text> => {
  const store = useProfilesStore.getState();
  const [existing] = await store.refresh();
  if (existing === undefined) return createFirst(DEFAULT_PROFILE_NAME, 'brock-app:boot.profiles.single');
  store.setActive(existing);
  return msg('brock-app:boot.profiles.single', { name: existing.name });
};

const profilesTask: RendererBootTask = {
  id: 'profiles',
  label: msg('brock-app:boot.task.profiles'),
  run: async ({ report, product }) => {
    const outcome = await (product.singleProfile === true ? implicitProfile() : pickProfile(product.initialProfile));
    getAppLog().log('app', fallbackText(outcome));
    report(1, outcome);
  },
};

export { profilesTask };
