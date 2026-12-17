// Pure discovery logic shared by CLI and fixture tests.
import { htmlToText } from './ats-html-text.mjs';
export const sourceKey = ({ provider, board }) => provider + ':' + board;
export const day = (now = new Date()) => now.toISOString().slice(0, 10);
export const allowedHosts = new Set(['boards.greenhouse.io', 'job-boards.greenhouse.io', 'jobs.lever.co', 'jobs.eu.lever.co', 'jobs.ashbyhq.com']);
export function boardUrl({ provider, board }) {
  if (!/^[a-zA-Z0-9_-]+$/.test(board)) throw new Error('Invalid board slug');
  if (provider === 'greenhouse') return 'https://boards-api.greenhouse.io/v1/boards/' + board + '/jobs?content=true';
  if (provider === 'lever') return 'https://api.lever.co/v0/postings/' + board + '?mode=json';
  if (provider === 'ashby') return 'https://api.ashbyhq.com/posting-api/job-board/' + board;
  throw new Error('Unknown provider');
}

export function canonicalUrl(input, source) {
  const url = new URL(input);
  if (url.protocol !== 'https:' || !allowedHosts.has(url.hostname) || url.username || url.password || url.port) throw new Error('Untrusted job link');
  const hosts = { greenhouse: ['boards.greenhouse.io', 'job-boards.greenhouse.io'], lever: ['jobs.lever.co', 'jobs.eu.lever.co'], ashby: ['jobs.ashbyhq.com'] };
  if (!hosts[source.provider]?.includes(url.hostname) || url.pathname.split('/')[1]?.toLowerCase() !== source.board.toLowerCase()) throw new Error('Posting does not belong to board');
  const path = url.pathname.replace(/\/+$/, '').replace(/\/apply$/, '');
  if (source.provider === 'greenhouse' ? !/^\/[^/]+\/jobs\/\d+$/.test(path) : !/^\/[^/]+\/[a-zA-Z0-9-]+$/.test(path)) throw new Error('Invalid posting path');
  return 'https://' + url.hostname + path;
}

export function isFde(title) {
  return /\bforward[\s-]+deployed\b/i.test(title) && /\b(?:engineer(?:ing)?|developer|architect)\b/i.test(title);
}
export function classifyRegion(location) {
  const value = location.toLowerCase();
  const matches = [
    ['india', /\b(india|bengaluru|bangalore|mumbai|pune|hyderabad|chennai|delhi|gurugram|gurgaon|noida)\b/],
    ['europe', /\b(europe|uk|united kingdom|london|ireland|dublin|germany|berlin|munich|france|paris|netherlands|amsterdam|spain|barcelona|madrid|switzerland|zurich|poland|stockholm|sweden|portugal|lisbon|finland|helsinki|italy|milan|denmark|copenhagen|austria|vienna|belgium|brussels|norway|oslo|prague|czechia)\b/],
    ['us', /\b(united states|usa|u\.s\.|us|new york|san francisco|seattle|boston|austin|washington|chicago|los angeles|denver|atlanta|california|texas|nyc|dc)\b/],
    ['other', /\b(emea|canada|toronto|vancouver|singapore|australia|sydney|japan|tokyo|uae|dubai|saudi arabia|riyadh|israel|tel aviv|brazil|mexico|asia|africa|middle east)\b/]
  ].filter(([, re]) => re.test(value));
  return matches.length === 1 ? matches[0][0] : 'other';
}

export function classifyExperience(description = '') {
  // Only explicit numeric experience requirements; do not infer from seniority.
  const plain = htmlToText(String(description)).replace(/\s+/g, ' ');
  const values = [...plain.matchAll(/\b(?:minimum(?: of)?\s+|at least\s+)?(\d{1,2})(?:\s*\+|\s*[-–]\s*\d{1,2})?\s+years?(?:\s+of)?\s+(?:(?:relevant|professional|hands-on|software|engineering|work|industry|technical)\s+){0,3}experience\b/gi)].map(m => Number(m[1]));
  const unique = [...new Set(values.filter(n => n <= 40))];
  return unique.length === 1 ? unique[0] : null;
}

export function normalizeBoard(source, payload, checkedAt) {
  const raw = source.provider === 'lever' ? payload : payload?.jobs;
  if (!Array.isArray(raw)) throw new Error('Unexpected board response');
  if (source.provider === 'greenhouse' && Number.isInteger(payload.meta?.total) && payload.meta.total !== raw.length) throw new Error('Incomplete Greenhouse feed');
  const rows = [];
  for (const job of raw) {
    const title = source.provider === 'lever' ? job?.text : job?.title;
    if (typeof title !== 'string' || !title.trim()) throw new Error('Missing posting title');
    if (!isFde(title) || job.isListed === false || (source.provider === 'greenhouse' && job.internal_job_id === null)) continue;
    const url = canonicalUrl(source.provider === 'greenhouse' ? job.absolute_url : source.provider === 'lever' ? job.hostedUrl : job.jobUrl, source);
    const location = (source.provider === 'greenhouse' ? job.location?.name : source.provider === 'lever' ? job.categories?.allLocations?.join(', ') || job.categories?.location : [job.location, ...(job.secondaryLocations || []).map(l => l.location)].filter(Boolean).join(', ')) || 'Not specified';
    if (typeof location !== 'string') throw new Error('Invalid location');
    const workplace = source.provider === 'lever' ? job.workplaceType : source.provider === 'ashby' ? job.workplaceType : '';
    const remote = /^(remote)$/i.test(workplace || '') || (!workplace && !/\b(?:not remote|no remote|hybrid|on[- ]?site)\b/i.test(location) && /\bremote\b/i.test(location));
    const description = source.provider === 'greenhouse' ? job.content : source.provider === 'lever' ? [job.descriptionPlain, job.additionalPlain, ...(job.lists || []).map(l => l.content)].filter(Boolean).join(' ') : job.descriptionPlain || job.descriptionHtml;
    rows.push({ id: sourceKey(source) + ':' + url.split('/').at(-1), company: source.company, title: title.trim(), location, region: classifyRegion(location), remote, years: classifyExperience(description), url, source: sourceKey(source), checkedAt });
  }
  return rows;
}

export function mergeCatalog(previous, outcomes) {
  const succeeded = new Set(outcomes.filter(o => o.ok).map(o => o.source));
  const combined = [...previous.filter(j => !succeeded.has(j.source)), ...outcomes.filter(o => o.ok).flatMap(o => o.jobs)];
  const unique = new Map();
  for (const job of combined) {
    // Normalize legacy Greenhouse domain aliases to the same identity.
    const key = job.url.replace('://boards.greenhouse.io/', '://job-boards.greenhouse.io/').split('?')[0].replace(/\/$/, '');
    const old = unique.get(key);
    if (!old || job.checkedAt >= old.checkedAt) unique.set(key, job);
  }
  return [...unique.values()].sort((a, b) => b.checkedAt.localeCompare(a.checkedAt) || a.company.localeCompare(b.company) || a.url.localeCompare(b.url));
}

export async function collectBoards(sources, { fetcher = fetch, now = new Date(), pause = ms => new Promise(resolve => setTimeout(resolve, ms)) } = {}) {
  const outcomes = [];
  for (const source of sources) {
    let error;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetcher(boardUrl(source), { signal: AbortSignal.timeout(15000), redirect: 'error', headers: { Accept: 'application/json' } });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const jobs = normalizeBoard(source, await response.json(), day(now));
        outcomes.push({ source: sourceKey(source), ok: true, jobs });
        error = null;
        break;
      } catch (e) { error = e; if (attempt === 0) await pause(1000); }
    }
    if (error) outcomes.push({ source: sourceKey(source), ok: false, error: String(error.message || error) });
    await pause(250);
  }
  return outcomes;
}

export function renderCatalog(jobs, reviewed) {
  // Escape script-significant characters and Unicode line separators.
  const json = value => JSON.stringify(value, null, 2).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  return '// Generated catalog. Refresh with npm run jobs:refresh; do not edit by hand.\nexport const catalogReviewed = ' + json(reviewed) + ';\nexport const catalog = ' + json(jobs) + ';\n';
}
