import { RateLimitError } from "@/server/errors/api-error";

interface RateLimitBucket {
  timestamps: number[];
}

const buckets = new Map<string, RateLimitBucket>();

export function extractClientIdentifier(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "local-anonymous";
}

export function enforceRateLimit(
  clientId: string,
  maxRequests: number,
  windowMs: number,
  now: number = Date.now()
): { remaining: number; limit: number } {
  const windowStart = now - windowMs;

  // Opportunistic cleanup so stale client keys do not accumulate
  if (buckets.size > 1000) {
    for (const [key, entry] of buckets.entries()) {
      const fresh = entry.timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        buckets.delete(key);
      } else {
        entry.timestamps = fresh;
      }
    }
  }

  const existing = buckets.get(clientId);
  const activeTimestamps = existing
    ? existing.timestamps.filter((ts) => ts > windowStart)
    : [];

  if (activeTimestamps.length >= maxRequests) {
    const oldest = activeTimestamps[0] ?? now;
    const retryAfterSeconds = Math.ceil((oldest + windowMs - now) / 1000);
    buckets.set(clientId, { timestamps: activeTimestamps });
    throw new RateLimitError(retryAfterSeconds);
  }

  activeTimestamps.push(now);
  buckets.set(clientId, { timestamps: activeTimestamps });

  return {
    remaining: Math.max(0, maxRequests - activeTimestamps.length),
    limit: maxRequests,
  };
}

export function resetRateLimiter(): void {
  buckets.clear();
}
