/* @layer electron-main @kind logic */
import { networkInterfaces } from 'os';
import type { NetworkInterfaceInfo } from 'os';
import type { LanAddress } from '@drizztdourden08/brock-core/types';

const UNREACHABLE = /^(127\.|169\.254\.|::1$|fe80:)/i;
const VIRTUAL_ADAPTER = /virtualbox|vbox|vmware|vmnet|vethernet|hyper-v|wsl|docker|veth|virbr|br-|loopback/i;

const rankOf = (address: LanAddress): number =>
  (VIRTUAL_ADAPTER.test(address.interfaceName) ? 2 : 0) + (address.family === 'IPv4' ? 0 : 1);

/**
 * @param interfaces the map os.networkInterfaces() returns
 * @returns reachable addresses, real adapters before virtual ones, IPv4 before IPv6
 */
const rankLanAddresses = (interfaces: NodeJS.Dict<NetworkInterfaceInfo[]>): LanAddress[] =>
  Object.entries(interfaces)
    .flatMap(([interfaceName, infos]) => (infos ?? [])
      .filter((info) => !info.internal && !UNREACHABLE.test(info.address))
      .map((info): LanAddress => ({ interfaceName, address: info.address, family: info.family, cidr: info.cidr })))
    .sort((a, b) => rankOf(a) - rankOf(b));

const lanAddresses = (): LanAddress[] => rankLanAddresses(networkInterfaces());

export { lanAddresses, rankLanAddresses };
