interface Bucket {
  count: number;
  resetAt: number;
}

const MAX_BUCKETS = 10_000;

/**
 * Fixed-window in-memory rate limiter with bounded memory. Per-instance only, which is fine for a demo.
 * Swap for Vercel KV/Upstash for a real multi-instance deployment.
 */
export function createRateLimiter({ max, windowMs }: { max: number; windowMs: number }) {
  const buckets = new Map<string, Bucket>();

  return function check(key: string, now = Date.now()): { ok: boolean; retryAfterSec: number } {
    const bucket = buckets.get(key);
    if (!bucket || bucket.resetAt <= now) {
      buckets.delete(key);
      // Map preserves insertion order, so the first key is always the oldest window.
      while (buckets.size >= MAX_BUCKETS) buckets.delete(buckets.keys().next().value as string);
      buckets.set(key, { count: 1, resetAt: now + windowMs });
      return { ok: true, retryAfterSec: 0 };
    }
    bucket.count += 1;
    const ok = bucket.count <= max;
    return { ok, retryAfterSec: ok ? 0 : Math.ceil((bucket.resetAt - now) / 1000) };
  };
}

/**
 * Client IP from headers set by the trusted edge proxy. `x-real-ip` is written by Vercel; otherwise
 * use the last X-Forwarded-For hop (appended by the proxy), never the client-controlled first one.
 */
export function clientIp(headers: Headers): string {
  const real = headers.get("x-real-ip")?.trim();
  if (real) return real;
  const hops = headers
    .get("x-forwarded-for")
    ?.split(",")
    .map((h) => h.trim())
    .filter(Boolean);
  return hops?.at(-1) ?? "anon";
}
