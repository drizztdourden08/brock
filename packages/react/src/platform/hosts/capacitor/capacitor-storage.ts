/* @layer renderer-shell @kind logic */
import type { DataLocation, StoragePort, StorageSummary } from '@drizztdourden08/brock-core';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { controlSources } from '../../../app/control-sources';
import { dataDomainsState } from '../../../storage/data-domains-state';
import { capacitorPlugins } from './capacitor-plugins';
import { DATA_DIRECTORY } from './capacitor.constants';
import { measureCapacitorDomain } from './measure-capacitor-domain';

const locationOf = async (): Promise<DataLocation> => {
  const found = await capacitorPlugins.files()?.getUri({ path: '', directory: DATA_DIRECTORY }).catch(() => null);
  const system = capacitorPlugins.platform() === 'ios' ? 'iOS' : 'Android';
  return { path: found?.uri ?? '', osLabel: controlSources.get().text(msg('brock-shell:host.app-storage', { system })), canReveal: false };
};

const summaryOf = async (): Promise<StorageSummary> => {
  const files = capacitorPlugins.files();
  const domains = files ? await Promise.all(dataDomainsState.domains.map((def) => measureCapacitorDomain(files, def))) : [];
  return { location: await locationOf(), domains, totalBytes: domains.reduce((sum, usage) => sum + usage.bytes, 0) };
};

const createCapacitorStorage = (): StoragePort => ({
  getLocation: locationOf,
  reveal: () => Promise.resolve(),
  revealProfile: () => Promise.resolve(false),
  getSummary: summaryOf,
});

export { createCapacitorStorage };
