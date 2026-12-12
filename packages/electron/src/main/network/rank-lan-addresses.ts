/* @layer electron-main @kind logic */
import type { NetworkInterfaceInfo } from 'os';
import type { LanAddress } from '@drizztdourden08/brock-core/types';
import { UNREACHABLE_ADDRESS, VIRTUAL_ADAPTER } from './lan-addresses.constants';

const rankOf = (address: LanAddress): number =>
  (VIRTUAL_ADAPTER.test(address.interfaceName) ? 2 : 0) + (address.family === 'IPv4' ? 0 : 1);

const rankLanAddresses = (interfaces: NodeJS.Dict<NetworkInterfaceInfo[]>): LanAddress[] =>
  Object.entries(interfaces)
    .flatMap(([interfaceName, infos]) => (infos ?? [])
      .filter((info) => !info.internal && !UNREACHABLE_ADDRESS.test(info.address))
      .map((info): LanAddress => ({ interfaceName, address: info.address, family: info.family, netmask: info.netmask, cidr: info.cidr })))
    .sort((a, b) => rankOf(a) - rankOf(b));

export { rankLanAddresses };
