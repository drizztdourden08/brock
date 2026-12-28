/* @layer renderer-shell @kind logic */
import type { SecretSources } from './streamer-mode.type';

const present = (values: readonly (string | null | undefined)[]): string[] =>
  values.filter((value): value is string => typeof value === 'string' && value.trim() !== '');

const serverForms = (server: string): string[] => {
  const hostAndPort = server.replace(/^[a-z]+:\/\//i, '').replace(/\/.*$/, '');
  return [server, hostAndPort, hostAndPort.replace(/:\d+$/, '')];
};

const secretsOf = ({ seeds, servers, names }: SecretSources): string[] => {
  const all = [...present(seeds), ...present(servers).flatMap(serverForms), ...present(names)];
  return [...new Set(all.filter((value) => value !== ''))].sort((a, b) => b.length - a.length);
};

export { secretsOf };
