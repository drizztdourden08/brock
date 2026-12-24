/* @layer core @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { nextUpload } from './next-upload';
import type { CurrentUpload, UploadState, UploaderDeps } from './uploader.type';

const finishUpload = (deps: UploaderDeps, state: UploadState, target: CurrentUpload, ok: boolean): void => {
  if (!ok) {
    deps.fail({ code: 'upload-failed', message: msg('randomizer:lobby.failure.not-stored') });
    return;
  }
  deps.emit({ type: 'upload-done', sha256: target.file.sha256 });
  nextUpload(deps, state);
};

export { finishUpload };
