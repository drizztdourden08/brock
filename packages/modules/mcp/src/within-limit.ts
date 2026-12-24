/* @layer core @kind logic */
import { abortOf } from './abort-of';

const withinLimit = <T>(limitMs: number, job: (signal: AbortSignal) => Promise<T>): Promise<T> => {
  const signal = AbortSignal.timeout(limitMs);
  return Promise.race([job(signal), abortOf(signal)]);
};

export { withinLimit };
