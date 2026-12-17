/* @layer electron-main @kind logic */
import type { NetworkInterfaceInfo } from 'os';
import type { LanAddress } from '@drizztdourden08/brock-core/types';
import { UNREACHABLE_ADDRESS, VIRTUAL_ADAPTER, VIRTUAL_MAC } from './lan-addresses.constants';

const isVirtual = (interfaceName: string, mac: string): boolean => VIRTUAL_ADAPTER.test(interfaceName) || VIRTUAL_MAC.test(mac);

const rankOf = (interfaceName: string, info: NetworkInterfaceInfo): number =>
  (isVirtual(interfaceName, info.mac) ? 2 : 0) + (info.family === 'IPv4' ? 0 : 1);

const rankLanAddresses = (interfaces: NodeJS.Dict<NetworkInterfaceInfo[]>): LanAddress[] =>
  Object.entries(interfaces)
    .flatMap(([interfaceName, infos]) => (infos ?? [])
      .filter((info) => !info.internal && !UNREACHABLE_ADDRESS.test(info.address))
      .map((info) => ({ interfaceName, info, rank: rankOf(interfaceName, info) })))
    .sort((a, b) => a.rank - b.rank)
    .map(({ interfaceName, info }): LanAddress => ({ interfaceName, address: info.address, family: info.family, netmask: info.netmask, cidr: info.cidr }));

export { rankLanAddresses };
