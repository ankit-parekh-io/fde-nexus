import { test } from 'node:test';
import assert from 'node:assert/strict';
import { manualRefresh, assertPagesSource, waitForPublic, pagesRequest } from '../../scripts/manual-opportunity-refresh.mjs';

const now = new Date();
const reviewed = now.toISOString().slice(0, 10);
const previous = { schemaVersion: 1, reviewed, generatedAt: null, sources: [], jobs: [] };
const candidate = { ...previous, generatedAt: now.toISOString(), sources: [
  { source: 'lever:one', ok: true, count: 0 },
  { source: 'lever:two', ok: false, count: 0 }
] };
const sha = 'a'.repeat(40);
const commit = 'b'.repeat(40);
function fixture(mode, overrides = {}) {
  const calls = [];
  const args = {
    mode, token: 'fixture', now,
    read: async () => { calls.push('read'); return { sha, snapshot: previous }; },
    refresh: async snapshot => { assert.equal(snapshot, previous); calls.push('refresh'); return candidate; },
    publish: async (snapshot, options) => { assert.equal(snapshot, candidate); assert.equal(options.sha, sha); calls.push('publish'); return commit; },
    pages: async (path, _token, options) => {
      calls.push(path === '/pages' ? 'settings' : 'build');
      if (path !== '/pages') assert.equal(options.method, 'POST');
      return { build_type: 'workflow' };
    },
    verify: async (snapshot, options) => { calls.push(snapshot === previous && options?.attempts === 1 ? 'preflight' : 'verify'); },
    report: () => {},
    ...overrides
  };
  return { calls, args };
}

test('preview performs no writes or Pages builds', async () => {
  const { calls, args } = fixture('preview');
  const report = await manualRefresh(args);
  assert.deepEqual(calls, ['read', 'refresh']);
  assert.equal(report.published, false);
  assert.deepEqual(report.failed, ['lever:two']);
});

test('publish uses preflight, compare-and-swap, explicit build, and public verification', async () => {
  const { calls, args } = fixture('publish');
  const report = await manualRefresh(args);
  assert.deepEqual(calls, ['settings', 'read', 'refresh', 'preflight', 'publish', 'build', 'verify']);
  assert.equal(report.commit, commit);
  assert.equal(report.deployed, true);
});

test('redeploy never collects jobs or changes the catalog', async () => {
  const { calls, args } = fixture('redeploy');
  assert.equal((await manualRefresh(args)).deployed, true);
  assert.deepEqual(calls, ['settings', 'read', 'build', 'verify']);
});

test('wrong Pages source and unpublished prior snapshot block writes', async () => {
  assert.throws(() => assertPagesSource({ build_type: 'legacy' }), /Expected existing Pages/);
  const { calls, args } = fixture('publish', { verify: async () => { throw new Error('stale public catalog'); } });
  await assert.rejects(manualRefresh(args), /stale public catalog/);
  assert.ok(!calls.includes('publish'));
});

test('publication or build failure is not silently retried', async () => {
  const p = fixture('publish', { publish: async () => { throw new Error('conflict'); } });
  await assert.rejects(manualRefresh(p.args), /conflict/);
  assert.ok(!p.calls.includes('build'));
  const b = fixture('publish');
  const original = b.args.pages;
  b.args.pages = async (...args) => {
    if (args[0] === '/actions/workflows/pages.yml/dispatches') throw new Error('build denied');
    return original(...args);
  };
  await assert.rejects(manualRefresh(b.args), /build denied/);
  assert.equal(b.calls.filter(c => c === 'publish').length, 1);
  assert.ok(!b.calls.includes('verify'));
});

test('public verification compares the full snapshot and never sends token', async () => {
  let count = 0;
  const fetcher = async (url, options) => {
    assert.match(String(url), /^https:\/\/ankit-parekh-io\.github\.io\/fde-nexus\/src\/data\/opportunities\.json\?/);
    assert.equal(options.credentials, 'omit');
    assert.equal(options.headers.Authorization, undefined);
    count++;
    return { ok: true, text: async () => JSON.stringify(count === 1 ? previous : candidate) };
  };
  assert.equal(await waitForPublic(candidate, { fetcher, pause: async () => {}, attempts: 2 }), true);
  assert.equal(count, 2);
  await assert.rejects(waitForPublic(candidate, { fetcher: async () => ({ ok: true, text: async () => JSON.stringify(previous) }), attempts: 1 }), /not reached/);
});

test('Pages API request is scoped to repository and does not retry denied builds', async () => {
  let attempts = 0;
  await assert.rejects(pagesRequest('/actions/workflows/pages.yml/dispatches', 'fixture', { method: 'POST', fetcher: async (url, options) => {
    attempts++;
    assert.equal(url, 'https://api.github.com/repos/ankit-parekh-io/fde-nexus/actions/workflows/pages.yml/dispatches');
    assert.equal(options.method, 'POST');
    assert.equal(options.redirect, 'error');
    assert.deepEqual(JSON.parse(options.body), { ref: 'main' });
    return { ok: false, status: 403 };
  } }), /403/);
  assert.equal(attempts, 1);
});
