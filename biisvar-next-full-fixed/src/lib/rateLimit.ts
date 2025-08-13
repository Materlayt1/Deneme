const windows = new Map<string, { count: number; ts: number }>()

export function rateLimit(key: string, limit = 20, ttlMs = 60_000) {
  const now = Date.now()
  const rec = windows.get(key)
  if (!rec || now - rec.ts > ttlMs) {
    windows.set(key, { count: 1, ts: now })
    return { allowed: true, remaining: limit - 1 }
  }
  if (rec.count >= limit) return { allowed: false, remaining: 0 }
  rec.count++
  return { allowed: true, remaining: limit - rec.count }
}
