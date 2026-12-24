/* @layer renderer-shell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { RendererBootTask } from '@drizztdourden08/brock-react';
import { startControllerEventLog } from '../controller-event-log/controller-event-log';
import { startControllerDevices } from './start-controller-devices';
import { startControllerFamilyCache } from './start-controller-family-cache';
import { startControllerInputFeed } from './start-controller-input-feed';
import { startControllerNameCache } from './start-controller-name-cache';

const controllerInputBootTask: RendererBootTask = {
  id: 'controller-input',
  label: msg('input:boot.controllerInput'),
  weight: 1,
  run: () => {
    startControllerDevices();
    startControllerInputFeed();
    startControllerNameCache();
    startControllerFamilyCache();
    startControllerEventLog();
  },
};

export { controllerInputBootTask };
