/* @layer core @kind logic */
import type { ByteCache, ByteCacheEntry, ByteCacheOptions } from './byte-cache.type';

const createByteCache = <K, V>(options: ByteCacheOptions<K, V>): ByteCache<K, V> => {
  const { budgetBytes, isPinned, onEvict } = options;
  const entries = new Map<K, ByteCacheEntry<V>>();
  let total = 0;

  const drop = (key: K): void => {
    const entry = entries.get(key);
    if (!entry) return;
    entries.delete(key);
    total -= entry.bytes;
    onEvict?.(entry.value);
  };

  const trim = (newest: K): void => {
    for (const key of [...entries.keys()]) {
      if (total <= budgetBytes) return;
      if (key !== newest && isPinned?.(key) !== true) drop(key);
    }
  };

  const get = (key: K): V | undefined => {
    const entry = entries.get(key);
    if (!entry) return undefined;
    entries.delete(key);
    entries.set(key, entry);
    return entry.value;
  };

  const set = (key: K, value: V, bytes: number): void => {
    drop(key);
    entries.set(key, { value, bytes });
    total += bytes;
    trim(key);
  };

  const clear = (): void => { [...entries.keys()].forEach(drop); };

  return { get, set, clear, totalBytes: () => total };
};

export { createByteCache };
