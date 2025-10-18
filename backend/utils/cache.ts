type CacheEntry<T> = { value: T; expiresAt: number }
export class TTLCache<T = unknown> {
  private store = new Map<string, CacheEntry<T>>()
  constructor(
    private defaultTtlMs = 30_000,
    private maxSize = 1000,
  ) {}
  get(key: string): T | undefined {
    const e = this.store.get(key)
    if (!e) return undefined
    if (Date.now() > e.expiresAt) {
      this.store.delete(key)
      return undefined
    }
    return e.value
  }
  set(key: string, value: T, ttlMs = this.defaultTtlMs) {
    if (this.store.size >= this.maxSize) {
      // simple eviction: delete oldest
      const first = this.store.keys().next().value
      if (first) this.store.delete(first)
    }
    this.store.set(key, { value, expiresAt: Date.now() + ttlMs })
  }
  del(prefixOrKey: string) {
    for (const key of this.store.keys()) {
      if (key === prefixOrKey || key.startsWith(prefixOrKey)) this.store.delete(key)
    }
  }
  clear() {
    this.store.clear()
  }
}
