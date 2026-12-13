/**
 * Classify the age of the last successfully observed data.
 * This checks data freshness, not site availability or job completion.
 */
export function checkFreshness(
  { lastSuccessAt } = {},
  { now = Date.now(), maxAgeMs = 12 * 60 * 60 * 1000 } = {},
) {
  if (!Number.isFinite(now) || !Number.isFinite(maxAgeMs) || maxAgeMs <= 0) {
    throw new RangeError('Expected a finite clock and a positive freshness window');
  }
  const unknown = { status: 'unknown', lastSuccessAt: null, ageMs: null };
  if (typeof lastSuccessAt !== 'string') return unknown;
  const match = /^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(lastSuccessAt);
  if (!match) return unknown;
  const midnight = Date.parse(match[1] + 'T00:00:00Z');
  if (!Number.isFinite(midnight) || new Date(midnight).toISOString().slice(0, 10) !== match[1]) return unknown;

  const observed = Date.parse(lastSuccessAt);
  if (!Number.isFinite(observed) || observed > now) return unknown;
  const ageMs = now - observed;
  return {
    status: ageMs > maxAgeMs ? 'stale' : 'fresh',
    lastSuccessAt: new Date(observed).toISOString(),
    ageMs,
  };
}
