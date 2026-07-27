const attempts = new Map<string, number[]>();
export function allowBookingAttempt(key: string, now = Date.now()) {
  const windowStart = now - 10 * 60_000;
  const recent = (attempts.get(key) ?? []).filter(x => x > windowStart);
  if (recent.length >= 5) return false;
  recent.push(now); attempts.set(key, recent);
  return true;
}
