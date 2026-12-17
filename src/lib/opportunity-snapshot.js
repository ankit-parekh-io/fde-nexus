// Shared browser/server snapshot contract. Never execute downloaded code.
export const MAX_JOBS = 5000;
export const MAX_BYTES = 5_000_000;
const hosts = {
  greenhouse: ['job-boards.greenhouse.io', 'boards.greenhouse.io'],
  lever: ['jobs.lever.co', 'jobs.eu.lever.co'],
  ashby: ['jobs.ashbyhq.com']
};
const regions = new Set(['india', 'europe', 'us', 'other']);
const validDay = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
export function postingKey(job) {
  const url = new URL(job.url);
  return url.hostname.replace(/^boards\.greenhouse\.io$/, 'job-boards.greenhouse.io') + url.pathname.replace(/\/+$/, '').replace(/\/apply$/, '');
}
export function validateSnapshot(data, now = Date.now()) {
  const today = new Date(now).toISOString().slice(0, 10);
  if (!data || data.schemaVersion !== 1 || !validDay(data.reviewed) || data.reviewed > today || !Array.isArray(data.jobs) || data.jobs.length > MAX_JOBS || !Array.isArray(data.sources)) throw new Error('Invalid catalog envelope');
  if (data.generatedAt !== null && (typeof data.generatedAt !== 'string' || !Number.isFinite(Date.parse(data.generatedAt)) || Date.parse(data.generatedAt) > now || data.generatedAt.slice(0, 10) !== data.reviewed)) throw new Error('Invalid catalog timestamp');
  const seen = new Set();
  const ids = new Set();
  for (const j of data.jobs) {
    if (!j || !['id', 'company', 'title', 'location', 'source', 'url'].every(k => typeof j[k] === 'string' && j[k].trim() && j[k].length <= 1000) || !regions.has(j.region) || typeof j.remote !== 'boolean' || (j.years !== null && (!Number.isInteger(j.years) || j.years < 0 || j.years > 40)) || !validDay(j.checkedAt) || j.checkedAt > data.reviewed || (j.firstSeen !== undefined && (!validDay(j.firstSeen) || j.firstSeen > j.checkedAt))) throw new Error('Invalid posting');
    const [provider, board, extra] = j.source.split(':');
    const url = new URL(j.url);
    if (extra !== undefined || !/^[a-zA-Z0-9_-]+$/.test(board || '') || !hosts[provider]?.includes(url.hostname) || url.protocol !== 'https:' || url.username || url.password || url.port || url.search || url.hash || url.pathname.split('/')[1]?.toLowerCase() !== board.toLowerCase() || (provider === 'greenhouse' ? !/^\/[^/]+\/jobs\/\d+$/.test(url.pathname) : !/^\/[^/]+\/[a-zA-Z0-9-]+$/.test(url.pathname))) throw new Error('Untrusted posting URL');
    const key = postingKey(j);
    if (seen.has(key) || ids.has(j.id)) throw new Error('Duplicate posting');
    seen.add(key);
    ids.add(j.id);
  }
  for (const row of data.sources) {
    if (!row || typeof row.source !== 'string' || !/^(greenhouse|lever|ashby):[a-zA-Z0-9_-]+$/.test(row.source) || typeof row.ok !== 'boolean' || !Number.isInteger(row.count) || row.count < 0) throw new Error('Invalid source report');
  }
  return data;
}

export async function fetchSnapshot(url, { fetcher = fetch, now = Date.now() } = {}) {
  const response = await fetcher(url, { cache: 'no-store', credentials: 'omit', redirect: 'error', signal: AbortSignal.timeout(10000), headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('Catalog HTTP ' + response.status);
  const body = await response.text();
  if (body.length > MAX_BYTES) throw new Error('Catalog exceeds size limit');
  return validateSnapshot(JSON.parse(body), now);
}
