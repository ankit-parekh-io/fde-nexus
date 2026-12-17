import { open, readFile, writeFile, rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { employers } from './job-employers.mjs';
import { refreshSnapshot } from './opportunity-pipeline.mjs';

const path = fileURLToPath(new URL('../src/data/opportunities.json', import.meta.url));
const lock = path + '.lock';
const temp = path + '.tmp';
const dryRun = process.argv.includes('--dry-run');
let handle;
try {
  handle = await open(lock, 'wx');
  const previous = JSON.parse(await readFile(path, 'utf8'));
  const snapshot = await refreshSnapshot(previous, employers);
  for (const row of snapshot.sources) console.log(row.source + ': ' + (row.ok ? row.count + ' matching postings' : 'unavailable or quarantined'));
  if (!dryRun) {
    await writeFile(temp, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
    await rename(temp, path);
  }
  const succeeded = snapshot.sources.filter(o => o.ok).length;
  const failed = snapshot.sources.length - succeeded;
  console.log(JSON.stringify({ dryRun, attempted: snapshot.sources.length, succeeded, failed, jobs: snapshot.jobs.length, publishedLocally: !dryRun }));
  if (failed) process.exitCode = 2;
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  if (handle) {
    await handle.close();
    await rm(temp, { force: true });
    await rm(lock, { force: true });
  }
}
