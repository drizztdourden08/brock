/* @layer renderer-shell @kind logic */
const keyOf = (path: string): string => path.split('/').filter((part) => part !== '' && part !== '.').join('/');

const createFileTurns = () => {
  const tails = new Map<string, Promise<void>>();
  return <T>(path: string, work: () => Promise<T>): Promise<T> => {
    const key = keyOf(path);
    const run = (tails.get(key) ?? Promise.resolve()).then(work);
    const tail = run.then(() => undefined, () => undefined);
    tails.set(key, tail);
    void tail.then(() => {
      if (tails.get(key) === tail) tails.delete(key);
    });
    return run;
  };
};

export { createFileTurns };
