/* ==========================================================================
   ADMIN ATTEMPT THROTTLING — shared by login and password change
   app/lib/admin-throttle.ts

   Per-IP buckets (5 failed attempts / 15 minutes) that blunt credential
   stuffing against a single-tenant dashboard. In-memory by design: on
   serverless each warm instance keeps its own buckets, which is enough
   for a dashboard used by one person — the same trade-off the login
   action already documented before this module existed.
   ========================================================================== */

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

/** Best-effort client identity from the proxy headers Vercel sets. */
export function clientKey(requestHeaders: Headers): string {
  const forwarded = requestHeaders.get("x-forwarded-for");
  return (forwarded?.split(",")[0] ?? requestHeaders.get("x-real-ip") ?? "unknown").trim();
}

export function failedAttempts(key: string): number {
  const bucket = buckets.get(key);
  if (!bucket || Date.now() > bucket.resetAt) return 0;
  return bucket.count;
}

export function minutesLeft(key: string): number {
  const bucket = buckets.get(key);
  return bucket ? Math.max(Math.ceil((bucket.resetAt - Date.now()) / 60000), 1) : 1;
}

export function registerFailure(key: string): void {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }
  bucket.count += 1;
}

/** Clear the bucket after a successful authentication. */
export function clearKey(key: string): void {
  buckets.delete(key);
}

/** True while the IP is locked out. */
export function isLocked(key: string): boolean {
  return failedAttempts(key) >= MAX_ATTEMPTS;
}

/** Human message for the lockout state, shared by both endpoints. */
export function lockoutMessage(key: string): string {
  const minutes = minutesLeft(key);
  return `Too many attempts. Please wait ${minutes} minute${minutes === 1 ? "" : "s"} and try again.`;
}

/** Attempts remaining before the lock (0 once locked). */
export function attemptsLeft(key: string): number {
  return Math.max(MAX_ATTEMPTS - failedAttempts(key), 0);
}
