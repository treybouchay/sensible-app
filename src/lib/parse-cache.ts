const TTL_MS = 24 * 60 * 60 * 1000;

interface CacheEntry<T> {
  data: T;
  expires: number;
}

const store = new Map<string, CacheEntry<unknown>>();

function normalizeKey(namespace: string, query: string): string {
  return `${namespace}:${query.toLowerCase().replace(/\s+/g, " ").trim()}`;
}

export async function withParseCache<T>(
  namespace: string,
  query: string,
  fetcher: () => Promise<T | null>
): Promise<T | null> {
  const key = normalizeKey(namespace, query);
  const hit = store.get(key);
  if (hit && hit.expires > Date.now()) {
    return hit.data as T;
  }

  const data = await fetcher();
  if (data != null) {
    store.set(key, { data, expires: Date.now() + TTL_MS });
  }
  return data;
}

export function getParseCache<T>(namespace: string, query: string): T | null {
  const key = normalizeKey(namespace, query);
  const hit = store.get(key);
  if (hit && hit.expires > Date.now()) return hit.data as T;
  return null;
}

export function clearParseCache(): void {
  store.clear();
}
