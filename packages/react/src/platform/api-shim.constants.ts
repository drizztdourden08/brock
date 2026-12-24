/* @layer renderer-shell @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { controlSources } from '../app/control-sources';
import type { Returns } from './api-shim.type';

const BASE_LIST_METHODS = [
  'listProfiles',
  'listSessions',
  'fileList',
  'listJobs',
  'listDataDomains',
  'domainList',
  'takeOpenRequests',
  'getLanAddresses',
  'listPoppedWidgets',
  'documentVetDrop',
  'documentRememberedFolders',
  'documentRecent',
  'documentRecoverable',
];

const NOT_AVAILABLE = msg('brock-shell:host.not-available');

const BASE_RETURNS: Returns = {
  getAppState: () => ({ lastProfileId: null }),
  getAppVersion: () => '0.0.0',
  loadUiViews: () => ({}),
  fileExists: () => false,
  isMaximized: () => false,
  isFullscreen: () => false,
  isAudioMuted: () => false,
  setAudioMuted: () => false,
  setAlwaysOnTop: () => false,
  getDataLocation: () => ({ path: '(browser)', osLabel: 'Browser', canReveal: false }),
  getStorageSummary: () => ({ location: { path: '(browser)', osLabel: 'Browser', canReveal: false }, domains: [], totalBytes: 0 }),
  revealProfileFolder: () => ({ success: false, error: controlSources.get().text(NOT_AVAILABLE) }),
  openFolder: () => ({ success: false, error: controlSources.get().text(NOT_AVAILABLE) }),
  revealPath: () => ({ success: false, error: controlSources.get().text(NOT_AVAILABLE) }),
  saveFile: () => ({ saved: false }),
  runProcessJob: () => ({ status: 'rejected', error: controlSources.get().text(NOT_AVAILABLE) }),
};

export { BASE_LIST_METHODS, BASE_RETURNS };
