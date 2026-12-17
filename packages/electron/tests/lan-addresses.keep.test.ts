/* @layer electron-main @kind test */
import type { NetworkInterfaceInfo } from 'os';
import { describe, expect, it } from 'vitest';
import { rankLanAddresses } from '../src/main/network/rank-lan-addresses';

const v4 = (address: string, internal = false, mac = '00:00:00:00:00:00'): NetworkInterfaceInfo =>
  ({ address, family: 'IPv4', internal, netmask: '255.255.255.0', mac, cidr: `${address}/24` });
const v6 = (address: string): NetworkInterfaceInfo =>
  ({ address, family: 'IPv6', internal: false, netmask: 'ffff:ffff:ffff:ffff::', mac: '00:00:00:00:00:00', cidr: `${address}/64`, scopeid: 0 });

describe('K1 the LAN address is the real adapter', { tags: ['critical'] }, () => {
  it('puts the real adapter first and drops loopback and link-local addresses', () => {
    const ranked = rankLanAddresses({
      'VirtualBox Host-Only Network': [v4('192.168.56.1')],
      'vEthernet (WSL)': [v4('172.20.0.1')],
      'Ethernet 2': [v4('169.254.10.4'), v6('fe80::1')],
      'Loopback Pseudo-Interface 1': [v4('127.0.0.1', true)],
      Ethernet: [v6('2001:db8::5'), v4('192.168.2.41')],
    });
    expect(ranked.map((entry) => entry.address)).toEqual(['192.168.2.41', '2001:db8::5', '192.168.56.1', '172.20.0.1']);
    expect(ranked[0]).toEqual({ interfaceName: 'Ethernet', address: '192.168.2.41', family: 'IPv4', netmask: '255.255.255.0', cidr: '192.168.2.41/24' });
  });

  it.each(['0a:00:27', '00:50:56', '00:0c:29', '00:05:69', '00:15:5d', '00:1c:42'])('puts a virtual adapter with the mac prefix %s last, whatever its name', (prefix) => {
    const ranked = rankLanAddresses({
      'Ethernet 2': [v4('192.168.56.1', false, `${prefix}:00:00:0b`)],
      WiFi: [v4('192.168.2.41', false, 'a4:b1:c1:00:00:01')],
    });
    expect(ranked.map((entry) => entry.interfaceName)).toEqual(['WiFi', 'Ethernet 2']);
  });
});
