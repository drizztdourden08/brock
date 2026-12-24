/* @layer core @kind logic */
import { msg, type Message } from '@drizztdourden08/brock-core/i18n';
import { MAX_PORT, PORT_DIGITS } from './address.constants';
import type { ServerAddress } from './server-address.type';

const serverAddressError = ({ host, port }: ServerAddress): Message | null => {
  if (host.trim() === '') return msg('randomizer:address.no-host');
  const value = Number(port.trim());
  if (!PORT_DIGITS.test(port.trim()) || value < 1 || value > MAX_PORT) return msg('randomizer:address.port-range', { max: String(MAX_PORT) });
  return null;
};

export { serverAddressError };
