/* @layer electron-main @kind logic */
import type { MainLogLevel } from './main-log-file.type';

const rawConsole: Record<MainLogLevel, (...args: unknown[]) => void> = {
  log: console.log.bind(console),
  info: console.info.bind(console),
  warn: console.warn.bind(console),
  error: console.error.bind(console),
};

export { rawConsole };
