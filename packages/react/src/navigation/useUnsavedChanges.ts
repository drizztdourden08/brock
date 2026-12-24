/* @layer renderer-shell @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { useText } from '../i18n';
import { quitGuards } from '../quit/quit-guards';
import { leaveGuards } from './leave-guards';
import { UNSAVED_QUIT_MESSAGE } from './navigation.constants';

const useUnsavedChanges = (dirty: boolean, message: Text = UNSAVED_QUIT_MESSAGE): (() => void) => {
  const shown = useText()(message);
  const released = useRef(false);
  useEffect(() => {
    if (!dirty) return undefined;
    released.current = false;
    const offLeave = leaveGuards.add(() => !released.current);
    const offQuit = quitGuards.add(() => (released.current ? undefined : shown));
    return () => {
      offLeave();
      offQuit();
    };
  }, [dirty, shown]);
  return useCallback(() => { released.current = true; }, []);
};

export { useUnsavedChanges };
