import { setTimeout as delay } from 'node:timers/promises';
import { employers } from './job-employers.mjs';
import { refreshSnapshot } from './opportunity-pipeline.mjs';
import { readPublished, publishSnapshot } from './opportunity-publisher.mjs';
import { fetchSnapshot } from '../src/lib/opportunity-snapshot.js';

const api = 'https://api.github.com/repos/ankit-parekh-io/fde-nexus';
const publicUrl = 'https://ankit-parekh-io.github.io/fde-nexus/src/data/opportunities.json';

export async function pagesRequest(path, token, { method = 'GET', fetcher = fetch } = {}) {
  const response = await fetcher(api + path, {
    ...(method === 'POST' ? { body: JSON.stringify({ ref: 'main' }) } : {}),
    method, redirect: 'error', signal: AbortSignal.timeout(15000),
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' }
  });
  if (!response.ok) throw new Error('Pages ' + method + ' ' + path + ' HTTP ' + response.status);
  return response.status === 204 ? null : response.json();
}

export function assertPagesSource(settings) {
  if (settings.build_type !== 'workflow') {
    throw new Error('Expected existing Pages deployment via GitHub Actions; no settings changed');
  }
}

export async function waitForPublic(snapshot, { fetcher = fetch, pause = delay, attempts = 18 } = {}) {
  const expected = JSON.stringify(snapshot);
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const url = publicUrl + '?verification=' + Date.now() + '-' + attempt;
      const actual = await fetchSnapshot(url, { fetcher });
      if (JSON.stringify(actual) === expected) return true;
    } catch {
      // A queued build or CDN propagation may temporarily serve an old snapshot.
    }
    if (attempt + 1 < attempts) await pause(10000);
  }
  throw new Error('Public catalog has not reached the expected snapshot; inspect Pages and use redeploy, not another refresh');
}

export async function manualRefresh({ mode, token, sources = employers, now = new Date(), read = readPublished, refresh = refreshSnapshot, publish = publishSnapshot, pages = pagesRequest, verify = waitForPublic, report = console.log }) {
  if (!['preview', 'publish', 'redeploy'].includes(mode)) throw new Error('Unknown manual refresh mode');
  if (!token) throw new Error('Repository workflow token required');
  if (mode !== 'preview') assertPagesSource(await pages('/pages', token));
  const previous = await read({ token, now: now.getTime() });
  if (mode === 'redeploy') {
    await pages('/actions/workflows/pages.yml/dispatches', token, { method: 'POST' });
    report({ mode, buildRequested: true, catalogSha: previous.sha });
    await verify(previous.snapshot);
    return { mode, deployed: true, jobs: previous.snapshot.jobs.length };
  }
  const candidate = await refresh(previous.snapshot, sources, { now });
  const failed = candidate.sources.filter(s => !s.ok).map(s => s.source);
  const summary = { mode, generatedAt: candidate.generatedAt, jobs: candidate.jobs.length, attempted: candidate.sources.length, succeeded: candidate.sources.length - failed.length, failed, published: false, deployed: false };
  report(summary);
  if (mode === 'preview') return summary;
  // Do not pile up unpublished snapshots. Recover the previous build first.
  // Check once; never wait through another deployment before the new write.
  await verify(previous.snapshot, { attempts: 1 });
  const commit = await publish(candidate, { token, sha: previous.sha });
  report({ ...summary, commit, published: true });
  // GITHUB_TOKEN commits don't automatically trigger push workflows.
  // Explicitly request it. A failure is visible and the data commit is retained.
  await pages('/actions/workflows/pages.yml/dispatches', token, { method: 'POST' });
  report({ ...summary, commit, published: true, buildRequested: true });
  await verify(candidate);
  return { ...summary, commit, published: true, deployed: true };
}
