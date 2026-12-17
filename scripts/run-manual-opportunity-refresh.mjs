import { appendFile } from 'node:fs/promises';
import { manualRefresh } from './manual-opportunity-refresh.mjs';

const mode = process.env.FDE_REFRESH_MODE || 'preview';
const summaryFile = process.env.GITHUB_STEP_SUMMARY;
async function summary(value) {
  if (summaryFile) await appendFile(summaryFile, value + '\n');
}
let lastReport;
try {
  const result = await manualRefresh({
    mode,
    token: process.env.FDE_CATALOG_TOKEN,
    report: value => { lastReport = value; console.log(JSON.stringify(value)); }
  });
  console.log(JSON.stringify(result));
  await summary('## Opportunity Radar manual refresh\n\n' +
    'Mode: ' + mode + '\n\n' +
    'Catalog entries: ' + result.jobs + '\n\n' +
    'Repository publication: ' + (result.published ? result.commit : 'No new commit') + '\n\n' +
    'Public deployment verified: ' + (result.deployed ? 'Yes' : 'Not requested') + '\n\n' +
    'Unavailable sources: ' + (result.failed?.join(', ') || 'None reported') + '\n\n');
  if (result.failed?.length) console.warn('Partial refresh accepted by the existing source quality gates.');
} catch (error) {
  console.error(error.message);
  if (lastReport?.published) console.error('Catalog committed as ' + lastReport.commit + '; do not repeat publish until deployment is recovered.');
  await summary('## Manual refresh blocked or failed\n\n' +
    (lastReport?.published ? 'Catalog committed: ' + lastReport.commit + '. Public deployment not verified. Use redeploy after inspection.\n\n' : 'No publication confirmed by this run. Inspect main before retrying uncertain writes.\n\n'));
  process.exitCode = 1;
}
