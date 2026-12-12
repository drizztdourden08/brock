/* @layer electron-main @kind logic */
import { networkInterfaces } from 'os';
import type { LanAddress } from '@drizztdourden08/brock-core/types';
import { rankLanAddresses } from './rank-lan-addresses';

const lanAddresses = (): LanAddress[] => rankLanAddresses(networkInterfaces());

export { lanAddresses };
