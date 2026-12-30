/* @layer renderer-shell @kind logic */
import { createTurns } from '@drizztdourden08/brock-core';

const keyOf = (path: string): string => path.split('/').filter((part) => part !== '' && part !== '.').join('/');

const createFileTurns = () => {
  const inTurn = createTurns();
  return <T>(path: string, work: () => Promise<T>): Promise<T> => inTurn(keyOf(path), work);
};

export { createFileTurns };
