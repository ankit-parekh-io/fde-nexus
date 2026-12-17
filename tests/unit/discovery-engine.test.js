import test from 'node:test';
import assert from 'node:assert/strict';
import { boardUrl, normalizeBoard, classifyExperience, classifyRegion, canonicalUrl, mergeCatalog, collectBoards, renderCatalog } from '../../scripts/discovery-engine.mjs';

const sources = [
  { provider: 'greenhouse', board: 'example', company: 'Example' },
  { provider: 'lever', board: 'demo', company: 'Demo' },
  { provider: 'ashby', board: 'sample', company: 'Sample' }
];
const date = '2026-12-14';
const title = 'Forward Deployed Software Engineer';
const payloads = [
  { jobs: [{ title, absolute_url: 'https://job-boards.greenhouse.io/example/jobs/123', location: { name: 'Berlin, Germany' }, content: '5+ years of professional experience' }, { title: 'Account Executive' }] },
  [{ text: title, hostedUrl: 'https://jobs.lever.co/demo/abc-123', categories: { location: 'India' }, workplaceType: 'remote', descriptionPlain: '3 years of engineering experience' }],
  { jobs: [{ title, jobUrl: 'https://jobs.ashbyhq.com/sample/def-456', location: 'New York', workplaceType: 'OnSite', descriptionPlain: '8 years of work experience' }, { title, isListed: false }] }
];

test('all three adapters normalize public posting fixtures', () => {
  const jobs = sources.flatMap((s, i) => normalizeBoard(s, payloads[i], date));
  assert.equal(jobs.length, 3);
  assert.deepEqual(jobs.map(j => j.region), ['europe', 'india', 'us']);
  assert.deepEqual(jobs.map(j => j.years), [5, 3, 8]);
  assert.deepEqual(jobs.map(j => j.remote), [false, true, false]);
  assert.ok(jobs.every(j => j.checkedAt === date));
  assert.match(boardUrl(sources[0]), /boards-api\.greenhouse\.io/);
  assert.match(boardUrl(sources[1]), /api\.lever\.co/);
  assert.match(boardUrl(sources[2]), /api\.ashbyhq\.com/);
});

test('ambiguous or unsafe input fails conservatively', () => {
  assert.equal(classifyExperience('3 years of work experience and 5 years of engineering experience'), null);
  assert.equal(classifyExperience('Senior engineer'), null);
  assert.equal(classifyRegion('India / London'), 'other');
  assert.throws(() => canonicalUrl('https://evil.test/example/jobs/123', sources[0]));
  assert.throws(() => canonicalUrl('https://jobs.lever.co/other/abc', sources[1]));
  assert.throws(() => normalizeBoard(sources[0], { unexpected: [] }, date));
});

test('confirmed closures disappear, failed boards retain original timestamps, duplicates collapse', () => {
  const previous = sources.flatMap((s, i) => normalizeBoard(s, payloads[i], '2026-12-01'));
  const updated = normalizeBoard(sources[1], payloads[1], date);
  const jobs = mergeCatalog(previous, [
    { source: 'greenhouse:example', ok: true, jobs: [] },
    { source: 'lever:demo', ok: true, jobs: [...updated, ...updated] },
    { source: 'ashby:sample', ok: false }
  ]);
  assert.equal(jobs.length, 2);
  assert.equal(jobs.find(j => j.source === 'ashby:sample').checkedAt, '2026-12-01');
  assert.equal(jobs.find(j => j.source === 'lever:demo').checkedAt, date);
  assert.ok(!jobs.some(j => j.source === 'greenhouse:example'));
});

test('collector isolates retry failures without discarding successful boards', async () => {
  let calls = 0;
  const fetcher = async url => {
    calls++;
    if (url.includes('lever.co')) return { ok: false, status: 503 };
    return { ok: true, json: async () => url.includes('greenhouse') ? payloads[0] : payloads[2] };
  };
  const results = await collectBoards(sources, { fetcher, now: new Date(date), pause: async () => {} });
  assert.equal(calls, 4);
  assert.deepEqual(results.map(r => r.ok), [true, false, true]);
  assert.equal(results[1].error, 'HTTP 503');
});

test('generated module escapes script-significant text', () => {
  assert.ok(!renderCatalog([{ title: '</script>' }], date).includes('</script>'));
});
