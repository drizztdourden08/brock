/* @layer core @kind logic */
import type { PlayUploadKind } from '@drizztdourden08/archipelia-lobby-protocol';
import { handleUploadMessage } from './handle-upload-message';
import { nextUpload } from './next-upload';
import type { UploadState, Uploader, UploaderDeps } from './uploader.type';

const createUploader = <K extends PlayUploadKind>(deps: UploaderDeps<K>): Uploader => {
  const state: UploadState<K> = { queue: [], current: null, cancelled: false };
  return {
    start: (hashes) => {
      state.queue = [...hashes];
      nextUpload(deps, state);
    },
    handle: (message) => handleUploadMessage(deps, state, message),
    cancel: () => {
      state.cancelled = true;
      state.current = null;
    },
  };
};

export { createUploader };
