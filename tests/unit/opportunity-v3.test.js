import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateSnapshot, fetchSnapshot, postingKey } from '../../src/lib/opportunity-snapshot.js';
import { refreshSnapshot } from '../../scripts/opportunity-pipeline.mjs';
import { readPublished, publishSnapshot } from '../../scripts/opportunity-publisher.mjs';
import { htmlToText } from '../../scripts/ats-html-text.mjs';

const now = new Date('2026-12-15T12:00:00Z');
const employers = [
  { provider: 'greenhouse', board: 'example', company: 'Example' },
  { provider: 'lever', board: 'demo', company: 'Demo' },
  { provider: 'ashby', board: 'sample', company: 'Sample' },
  { provider: 'ashby', board: 'fourth', company: 'Fourth' }
];
const mkJob = (id, source = 'greenhouse:example', checkedAt = '2026-12-14') => {
  const [provider, board] = source.split(':');
  const url = provider === 'greenhouse' ? 'https://job-boards.greenhouse.io/' + board + '/jobs/' + id :
    'https://jobs.' + (provider === 'ashby' ? 'ashbyhq.com' : 'lever.co') + '/' + board + '/' + id;
  return { id: source + ':' + id, source, company: 'Example', title: 'Forward Deployed Engineer', location: 'London', region: 'europe', remote: false, years: null, url, checkedAt };
};
const initial = jobs => ({ schemaVersion: 1, reviewed: '2026-12-14', generatedAt: null, sources: [], jobs });
const ok = (source, jobs = []) => ({ source, ok: true, jobs });
const failure = source => ({ source, ok: false });
const outcomes = first => [first, ok('lever:demo'), ok('ashby:sample'), failure('ashby:fourth')];

test('checked-in launch catalog satisfies the V3 schema', async () => {
  const snapshot = JSON.parse(await readFile(new URL('../../src/data/opportunities.json', import.meta.url), 'utf8'));
  const checkTime = Math.max(Date.now(), Date.parse(snapshot.reviewed + 'T23:59:59Z'));
  assert.ok(validateSnapshot(snapshot, checkTime).jobs.length <= 5000);
});

test('snapshot validator rejects executable links, duplicates and future timestamps', () => {
  const j = mkJob(1);
  assert.equal(validateSnapshot(initial([j]), now.getTime()).jobs.length, 1);
  assert.throws(() => validateSnapshot(initial([{ ...j, url: 'javascript:alert(1)' }]), now.getTime()));
  assert.throws(() => validateSnapshot(initial([{ ...j, url: 'https://job-boards.greenhouse.io/wrong/jobs/1' }]), now.getTime()));
  assert.throws(() => validateSnapshot(initial([j, { ...j, id: 'duplicate', url: j.url.replace('job-boards', 'boards') }]), now.getTime()));
  assert.throws(() => validateSnapshot({ ...initial([j]), reviewed: '2027-01-01' }, now.getTime()));
  assert.equal(postingKey(j), postingKey({ ...j, url: j.url.replace('job-boards', 'boards') }));
});

test('refresh preserves original first observation, removes confirmed closures and keeps failed-board dates', async () => {
  const a = mkJob(1), closed = mkJob(2), retained = mkJob(3, 'ashby:fourth');
  const snapshot = await refreshSnapshot(initial([a, closed, retained]), employers, { now, collector: async () => outcomes(ok(a.source, [{ ...a, checkedAt: '2026-12-15' }])) });
  assert.equal(snapshot.jobs.length, 2);
  assert.equal(snapshot.jobs.find(j => j.id === a.id).firstSeen, '2026-12-14');
  assert.equal(snapshot.jobs.find(j => j.id === retained.id).checkedAt, '2026-12-14');
  assert.ok(!snapshot.jobs.some(j => j.id === closed.id));
});

test('low source success and suspicious board collapse prevent publication', async () => {
  const many = Array.from({ length: 12 }, (_, i) => mkJob(i + 1));
  await assert.rejects(refreshSnapshot(initial(many), employers, { now, collector: async () => outcomes(ok('greenhouse:example')) }), /Too few successful sources/);
  await assert.rejects(refreshSnapshot(initial([]), employers, { now, collector: async () => outcomes(failure('greenhouse:example')) }), /Too few successful sources/);
});

test('catalog fetch validates JSON and does not send credentials', async () => {
  const snapshot = initial([mkJob(1)]);
  const result = await fetchSnapshot('https://example.test/opportunities.json', { now: now.getTime(), fetcher: async (_url, options) => {
    assert.equal(options.credentials, 'omit');
    assert.equal(options.cache, 'no-store');
    return { ok: true, text: async () => JSON.stringify(snapshot) };
  } });
  assert.deepEqual(result, snapshot);
  await assert.rejects(fetchSnapshot('https://example.test/opportunities.json', { now: now.getTime(), fetcher: async () => ({ ok: true, text: async () => '{}' }) }));
});

test('publisher only writes canonical JSON on main with the read blob SHA', async () => {
  const snapshot = { ...initial([mkJob(1)]), reviewed: '2026-12-15', generatedAt: now.toISOString() };
  const sha = 'a'.repeat(40);
  const commit = 'b'.repeat(40);
  const calls = [];
  const fetcher = async (url, options) => {
    calls.push({ url, options });
    return { ok: true, json: async () => options.method === 'PUT' ? { commit: { sha: commit } } : { type: 'file', encoding: 'base64', sha, content: Buffer.from(JSON.stringify(snapshot)).toString('base64') } };
  };
  const before = await readPublished({ token: 'fixture-token', fetcher, now: now.getTime() });
  assert.equal(before.sha, sha);
  assert.equal(await publishSnapshot(snapshot, { token: 'fixture-token', sha: before.sha, fetcher, now: now.getTime() }), commit);
  const write = JSON.parse(calls[1].options.body);
  assert.equal(write.sha, sha);
  assert.equal(write.branch, 'main');
  assert.equal(calls[1].url, 'https://api.github.com/repos/ankit-parekh-io/fde-nexus/contents/src/data/opportunities.json');
  assert.deepEqual(JSON.parse(Buffer.from(write.content, 'base64').toString()), snapshot);
  let retries = 0;
  await assert.rejects(publishSnapshot(snapshot, { token: 'fixture-token', sha, now: now.getTime(), fetcher: async () => { retries++; return { ok: false, status: 409 }; } }), /409/);
  assert.equal(retries, 1);
});

test('adapted HTML normalization decodes text and handles out-of-range entities', () => {
  assert.equal(htmlToText('&lt;p&gt;5&nbsp;years&lt;/p&gt;'), '5 years');
  assert.equal(htmlToText('Bad &#x110000;'), 'Bad &#x110000;');
});
