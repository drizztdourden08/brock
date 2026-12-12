/* @layer electron-main @kind barrel */
export { initPaths } from '../main/paths/init-paths';
export { getUserDataPath } from '../main/paths/get-user-data-path';
export { getLegacyPath } from '../main/paths/get-legacy-path';
export { ensureDataDirectories } from '../main/paths/ensure-data-directories';
export { resolveDataPath } from '../main/files/resolve-data-path';
export { readJsonFile } from '../main/files/read-json-file';
export { writeJsonFile } from '../main/files/write-json-file';
export { createNodeFileStore } from '../main/files/node-file-store';
export type { NodeFileStoreOptions } from '../main/files/node-file-store.type';
export { createDataDomains } from './create-node-data-domains';
export type { DataDomains, DomainFiles } from '../main/storage/domain-files.type';
export { recoveryDir } from './recovery-dir';
export { listRecoverySnapshots } from './list-recovery-snapshots';
export { SNAPSHOT_EXT } from '../main/documents/recovery-snapshots.constants';
export { lanAddresses } from '../main/network/lan-addresses';
export { rankLanAddresses } from '../main/network/rank-lan-addresses';
export type { LanAddress } from '@drizztdourden08/brock-core/types';
