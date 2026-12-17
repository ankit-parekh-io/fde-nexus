import { collectBoards, mergeCatalog, day, sourceKey } from './discovery-engine.mjs';
import { validateSnapshot, postingKey } from '../src/lib/opportunity-snapshot.js';

export async function refreshSnapshot(previous, employers, { now = new Date(), collector = collectBoards } = {}) {
  validateSnapshot(previous, now.getTime());
  if (previous.generatedAt && Date.parse(previous.generatedAt) >= now.getTime()) throw new Error('Refresh must be newer than published snapshot');
  const keys = employers.map(sourceKey);
  if (!keys.length || new Set(keys).size !== keys.length) throw new Error('Invalid employer registry');
  const raw = await collector(employers, { now });
  if (raw.length !== keys.length || new Set(raw.map(o => o.source)).size !== keys.length || raw.some(o => !keys.includes(o.source))) throw new Error('Incomplete source results');
  const outcomes = raw.map(o => {
    if (!o.ok) return o;
    if (!Array.isArray(o.jobs) || o.jobs.some(j => j.source !== o.source || j.checkedAt !== day(now))) throw new Error('Invalid source snapshot');
    const before = previous.jobs.filter(j => j.source === o.source).length;
    // Do not accept an unexpectedly empty or severely truncated large feed as mass closures.
    if (before >= 10 && o.jobs.length < before / 2) return { source: o.source, ok: false, error: 'Anomalous board contraction' };
    return o;
  });
  const success = outcomes.filter(o => o.ok).length;
  if (success < Math.ceil(keys.length * 0.75)) throw new Error('Too few successful sources; publication blocked');
  const merged = mergeCatalog(previous.jobs, outcomes);
  // Adapted from job-board-aggregator/scripts/merge_data.py (MIT):
  // preserve first observation across refreshes; expire old entries.
  // Initial V2 dates are the earliest observations available to this system.
  const earlier = new Map(previous.jobs.map(j => [postingKey(j), j.firstSeen || j.checkedAt]));
  const cutoff = Date.parse(day(now)) - 14 * 86400000;
  const jobs = merged.filter(j => Date.parse(j.checkedAt) > cutoff).map(j => ({
    ...j, firstSeen: earlier.get(postingKey(j)) || j.checkedAt
  }));
  if (previous.jobs.length >= 10 && jobs.length < previous.jobs.length / 2) throw new Error('Anomalous catalog contraction; publication blocked');
  const snapshot = {
    schemaVersion: 1,
    reviewed: day(now),
    generatedAt: now.toISOString(),
    sources: outcomes.map(o => ({ source: o.source, ok: o.ok, count: o.ok ? o.jobs.length : 0 })),
    jobs
  };
  return validateSnapshot(snapshot, now.getTime());
}
