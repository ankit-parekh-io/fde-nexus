// Scheduled snapshot pattern inspired by cf-workers-joh.
// Run on an existing always-on Node host; never installs a service or schedules itself.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { setTimeout as delay } from 'node:timers/promises';

const interval = 6 * 60 * 60 * 1000;
const publish = process.argv.includes('--publish');
const script = fileURLToPath(new URL('./sync-opportunities.mjs', import.meta.url));
if (publish && !process.env.FDE_CATALOG_TOKEN) {
  console.error('Set FDE_CATALOG_TOKEN in the scheduler environment');
  process.exitCode = 1;
} else {
  async function run() {
    const code = await new Promise((resolve, reject) => {
      const child = spawn(process.execPath, [script, ...(publish ? ['--publish'] : [])], { stdio: 'inherit' });
      child.once('error', reject);
      child.once('exit', (exitCode, signal) => resolve(signal ? 1 : exitCode));
    });
    if (code === 2) console.warn('Partial refresh: consult source reports');
    else if (code !== 0) console.error('Refresh failed; retained published snapshot');
  }
  // Immediate refresh followed by UTC 00:00, 06:00, 12:00, 18:00 boundaries.
  // Await each child to prevent overlap within this process.
  for (;;) {
    try { await run(); } catch (error) { console.error(error.message); }
    const wait = interval - Date.now() % interval;
    await delay(wait);
  }
}
