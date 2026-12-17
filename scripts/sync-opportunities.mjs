import { employers } from './job-employers.mjs';
import { refreshSnapshot } from './opportunity-pipeline.mjs';
import { readPublished, publishSnapshot } from './opportunity-publisher.mjs';

const publish = process.argv.includes('--publish');
const token = process.env.FDE_CATALOG_TOKEN;
try {
  if (publish && !token) throw new Error('Set FDE_CATALOG_TOKEN on the scheduler host before publishing');
  const now = new Date();
  const previous = await readPublished({ token, now: now.getTime() });
  const snapshot = await refreshSnapshot(previous.snapshot, employers, { now });
  const succeeded = snapshot.sources.filter(s => s.ok).length;
  const report = { attempted: snapshot.sources.length, succeeded, jobs: snapshot.jobs.length, generatedAt: snapshot.generatedAt, published: false };
  if (publish) {
    report.commit = await publishSnapshot(snapshot, { token, sha: previous.sha });
    report.published = true;
  }
  console.log(JSON.stringify(report));
  for (const source of snapshot.sources.filter(s => !s.ok)) console.warn('Source unavailable or quarantined: ' + source.source);
  if (succeeded < snapshot.sources.length) process.exitCode = 2;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
