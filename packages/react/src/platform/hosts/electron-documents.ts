/* @layer renderer-shell @kind logic */
import type { DocumentsPort } from '@drizztdourden08/brock-core';
import { requireHostApi } from '../../host/require-host-api';
import { activeProfileId } from './active-profile-id';
import { controlSources } from '../../app/control-sources';
import { NO_PROFILE } from './electron-documents.constants';
import { toArrayBuffer } from './to-array-buffer';
import { openWatch } from './open-watch';

const createElectronDocuments = (): DocumentsPort => {
  const api = requireHostApi();
  const withProfile = <T>(none: T, call: (profileId: string) => Promise<T>): Promise<T> => {
    const profileId = activeProfileId();
    return profileId === null ? Promise.resolve(none) : call(profileId);
  };
  const needProfile = <T>(call: (profileId: string) => Promise<T>): Promise<T> => {
    const profileId = activeProfileId();
    return profileId === null ? Promise.reject(new Error(controlSources.get().text(NO_PROFILE))) : call(profileId);
  };
  return {
    open: ((opts) => api.documentOpen(opts, activeProfileId() ?? undefined)) as DocumentsPort['open'],
    saveAs: ((opts) => api.documentSaveAs(opts, activeProfileId() ?? undefined)) as DocumentsPort['saveAs'],
    openFolder: (opts) => api.documentOpenFolder(opts, activeProfileId() ?? undefined),
    revokeFolder: (path) => api.documentRevokeFolder(path),
    trash: (path) => api.documentTrash(path),
    reveal: (path) => api.documentReveal(path),
    rename: (from, to, options) => api.documentRename(from, to, options),
    copy: (from, to, options) => api.documentCopy(from, to, options),
    mkdir: (path, options) => api.documentMkdir(path, options),
    watch: (folder, options, listener) => openWatch(api, (id) => api.documentWatch(id, folder, options), listener),
    watchFile: (path, listener) => openWatch(api, (id) => api.documentWatchFile(id, path), listener),
    rememberedFolders: () => withProfile([], (profileId) => api.documentRememberedFolders(profileId)),
    regrant: (path) => needProfile((profileId) => api.documentRegrant(profileId, path)),
    forgetFolder: (path) => withProfile(false, (profileId) => api.documentForgetFolder(profileId, path)),
    canWrite: (folder) => api.documentCanWrite(folder),
    list: (folder, options) => api.documentList(folder, options),
    read: async (path) => new Uint8Array(await api.documentRead(path)),
    readText: (path) => api.documentReadText(path),
    write: (path, data, options) => api.documentWrite(path, toArrayBuffer(data), activeProfileId() ?? undefined, options),
    writeText: (path, text, options) => api.documentWriteText(path, text, activeProfileId() ?? undefined, options),
    recent: () => withProfile([], (profileId) => api.documentRecent(profileId)),
    clearRecent: () => withProfile<void>(undefined, (profileId) => api.documentClearRecent(profileId)),
    openRecent: (path) => withProfile(null, (profileId) => api.documentOpenRecent(profileId, path)),
    snapshot: (key, data, meta) => needProfile((profileId) => api.documentSnapshot(profileId, { ...meta, key, data: toArrayBuffer(data) })),
    recoverable: () => withProfile([], (profileId) => api.documentRecoverable(profileId)),
    restoreSnapshot: (key) => withProfile(null, async (profileId) => {
      const bytes = await api.documentRestoreSnapshot(profileId, key);
      return bytes === null ? null : new Uint8Array(bytes);
    }),
    discardSnapshot: (key) => withProfile<void>(undefined, (profileId) => api.documentDiscardSnapshot(profileId, key)),
  };
};

export { createElectronDocuments };
