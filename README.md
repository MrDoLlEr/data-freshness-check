# Data Freshness Check

A zero-dependency JavaScript utility for the case where a dashboard is up, but the data it serves is old. Classify an observation by the time it was last successfully collected, not by the time a retry ran or a server responded.

```js
import { checkFreshness } from './freshness.mjs';

const signal = checkFreshness(
  { lastSuccessAt: '2026-01-02T11:00:00Z' },
  { now: Date.parse('2026-01-02T13:00:00Z'), maxAgeMs: 60 * 60 * 1000 },
);

console.log(signal);
// { status: 'stale', lastSuccessAt: '2026-01-02T11:00:00.000Z', ageMs: 7200000 }
```

- **fresh:** the observation is within the allowed age, inclusive.
- **stale:** a valid past observation is older than the allowed age.
- **unknown:** no usable timestamp exists, or it is in the future. Treat this as unknown, not a pass.

Use a timestamp with seconds and an explicit timezone (UTC or offset). The defaults are the current clock and a 12-hour window. Supply the last successful **source observation** and preserve it after a failed refresh. The utility does not fetch data, check uptime, schedule execution, or expose input payloads or provider errors.

Run tests on Node.js 20 or later:

```sh
node --test freshness.test.mjs
```

License: MIT.
