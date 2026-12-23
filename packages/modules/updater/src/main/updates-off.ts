/* @layer electron-main @kind logic */
import { ENV_NOT_SET } from './updater-main.constants';

const updatesOff = (env: Readonly<Record<string, string | undefined>>, names: readonly string[] = []): boolean =>
  names.some((name) => {
    const value = env[name];
    return value !== undefined && value !== '' && value !== ENV_NOT_SET;
  });

export { updatesOff };
