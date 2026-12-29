/* @layer core @kind logic */
import type { PlayUploadKind } from '@drizztdourden08/archipelia-lobby-protocol';
import { beginUpload } from './begin-upload';
import type { UploadState, UploaderDeps } from './uploader.type';

const nextUpload = <K extends PlayUploadKind>(deps: UploaderDeps<K>, state: UploadState<K>): void => {
  for (let sha256 = state.queue.shift(); sha256 !== undefined; sha256 = state.queue.shift()) {
    const file = deps.files.get(sha256);
    if (file !== undefined) {
      beginUpload(deps, state, file, 0);
      return;
    }
  }
  state.current = null;
  deps.onIdle();
};

export { nextUpload };
