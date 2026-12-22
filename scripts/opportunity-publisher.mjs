import { validateSnapshot } from '../src/lib/opportunity-snapshot.js';

const endpoint = 'https://api.github.com/repos/ankit-parekh-io/fde-nexus/contents/src/data/opportunities.json';
const maxBytes = 900_000; // Stay below the Contents API inline-content limit.
const headers = token => ({
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(token ? { Authorization: 'Bearer ' + token } : {})
});
async function request(url, options, fetcher) {
  const res = await fetcher(url, { ...options, signal: AbortSignal.timeout(20000), redirect: 'error' });
  if (!res.ok) throw new Error('GitHub catalog HTTP ' + res.status);
  return res.json();
}
export async function readPublished({ token, fetcher = fetch, now = Date.now() } = {}) {
  const result = await request(endpoint + '?ref=main', { headers: headers(token), cache: 'no-store' }, fetcher);
  if (result.type !== 'file' || result.encoding !== 'base64' || !/^[a-f0-9]{40}$/.test(result.sha || '') || typeof result.content !== 'string' || result.content.length > maxBytes * 1.5) throw new Error('Unexpected GitHub catalog response');
  const raw = Buffer.from(result.content, 'base64').toString('utf8');
  if (Buffer.byteLength(raw) > maxBytes) throw new Error('Catalog exceeds publishing limit');
  return { sha: result.sha, snapshot: validateSnapshot(JSON.parse(raw), now) };
}

export async function publishSnapshot(snapshot, { token, sha, fetcher = fetch, now = Date.now() } = {}) {
  if (!token || !/^[a-f0-9]{40}$/.test(sha || '')) throw new Error('Publishing requires a token and current catalog SHA');
  validateSnapshot(snapshot, now);
  const raw = JSON.stringify(snapshot, null, 2) + '\n';
  if (Buffer.byteLength(raw) > maxBytes) throw new Error('Catalog exceeds publishing limit');
  // Compare-and-swap on the exact existing file SHA. No blind retries, no force push.
  const response = await request(endpoint, {
    method: 'PUT',
    headers: { ...headers(token), 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: 'data: refresh opportunity catalog ' + snapshot.generatedAt,
      content: Buffer.from(raw).toString('base64'),
      sha,
      branch: 'main'
    })
  }, fetcher);
  if (!/^[a-f0-9]{40}$/.test(response.commit?.sha || '')) throw new Error('Publication response lacks commit evidence; inspect before retrying');
  return response.commit.sha;
}
