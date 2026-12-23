/* @layer core @kind types */
interface ByteCacheOptions<K, V> {
  budgetBytes: number;
  isPinned?: (key: K) => boolean;
  onEvict?: (value: V) => void;
}

interface ByteCacheEntry<V> {
  value: V;
  bytes: number;
}

interface ByteCache<K, V> {
  get: (key: K) => V | undefined;
  set: (key: K, value: V, bytes: number) => void;
  clear: () => void;
  totalBytes: () => number;
}

export type { ByteCache, ByteCacheEntry, ByteCacheOptions };
