/* @layer core @kind logic */
import type { PlayUploadKind } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PreparedFile } from '../join/prepared-join.type';
import type { UploadState, UploaderDeps } from './uploader.type';

const beginUpload = <K extends PlayUploadKind>(
  deps: UploaderDeps<K>,
  state: UploadState<K>,
  file: PreparedFile<K>,
  attempt: number,
): void => {
  const seq = deps.link.nextSeq();
  state.current = { file, seq, attempt };
  deps.link.send({ type: 'upload.begin', seq, sha256: file.sha256, kind: file.kind, size: file.size });
};

export { beginUpload };
