/* @layer core @kind logic */
import type { PlayUploadKind } from '@drizztdourden08/archipelia-lobby-protocol';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { nextUpload } from './next-upload';
import type { CurrentUpload, UploadState, UploaderDeps } from './uploader.type';

const finishUpload = <K extends PlayUploadKind>(
  deps: UploaderDeps<K>,
  state: UploadState<K>,
  target: CurrentUpload<K>,
  ok: boolean,
): void => {
  if (!ok) {
    deps.fail({ code: 'upload-failed', message: msg('randomizer:lobby.failure.not-stored') });
    return;
  }
  deps.emit({ type: 'upload-done', sha256: target.file.sha256 });
  nextUpload(deps, state);
};

export { finishUpload };
