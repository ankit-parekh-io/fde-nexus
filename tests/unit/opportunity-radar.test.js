import test from 'node:test';
import assert from 'node:assert/strict';
import { isCatalogFresh, freshOpportunities, matchOpportunities, opportunityBatch, viewOpportunityRadar, radarHomeLink } from '../../src/lib/opportunity-radar.js';
import { catalog, catalogReviewed } from '../fixtures/opportunity-catalog.js';

test('catalog contains unique direct HTTPS employer posting links', () => {
  assert.equal(new Set(catalog.map((job) => job.id)).size, catalog.length);
  assert.equal(new Set(catalog.map((job) => job.url)).size, catalog.length);
  for (const job of catalog) {
    const url = new URL(job.url);
    assert.equal(url.protocol, 'https:');
    assert.ok(['job-boards.greenhouse.io', 'jobs.ashbyhq.com'].includes(url.hostname));
    assert.ok(job.years === null || Number.isInteger(job.years));
  }
});

test('filters by region, experience and remote listing without inventing matches', () => {
  assert.equal(matchOpportunities({}, catalog).length, catalog.length);
  assert.ok(matchOpportunities({ region: 'europe', remote: true }, catalog).every((job) => job.region === 'europe' && job.remote));
  assert.deepEqual(matchOpportunities({ region: 'india', level: 'early' }, catalog).map((job) => job.id), ['aistudio-in']);
  assert.deepEqual(matchOpportunities({ region: 'india', level: 'senior' }, catalog), []);
  assert.ok(matchOpportunities({ level: 'unknown' }, catalog).every((job) => job.years === null));
});

test('batches contain at most two distinct results, no wrap or repetition', () => {
  const all = matchOpportunities({}, catalog);
  const seen = [];
  for (let offset = 0; offset < all.length; offset += 2) {
    const batch = opportunityBatch(all, offset);
    assert.ok(batch.length <= 2);
    seen.push(...batch);
  }
  assert.deepEqual(seen, all);
  assert.deepEqual(opportunityBatch(all, all.length), []);
});

test('catalog expires after 14 days and future or invalid dates fail closed', () => {
  const day = 86400000;
  const reviewed = Date.parse(catalogReviewed + 'T00:00:00Z');
  assert.equal(isCatalogFresh(reviewed, catalogReviewed), true);
  assert.equal(isCatalogFresh(reviewed + 13 * day, catalogReviewed), true);
  assert.equal(isCatalogFresh(reviewed + 14 * day, catalogReviewed), false);
  assert.equal(isCatalogFresh(reviewed - 1, catalogReviewed), false);
  assert.equal(isCatalogFresh(reviewed, 'invalid'), false);
});

test('view includes an accessible dialog and ungated support links', () => {
  const { html, after } = viewOpportunityRadar();
  assert.match(html, /<dialog[^>]+aria-labelledby="op-radar-title"/);
  assert.match(html, /role="status"/);
  assert.match(html, /GitHub support is always optional/);
  assert.match(html, /not a live scan/);
  assert.equal(typeof after, 'function');
  assert.match(radarHomeLink(), /href="#\/careers"/);
});

test('discovery dialog places optional support and information outside the scrolling body', () => {
  const { html } = viewOpportunityRadar();
  const dialog = html.slice(html.indexOf('<dialog '), html.indexOf('</dialog>'));
  const header = dialog.indexOf('<header class="op-dialog-head">');
  const body = dialog.indexOf('<div class="op-dialog-body"');
  const footer = dialog.indexOf('<footer class="op-dialog-foot">');
  assert.ok(header >= 0 && body > header && footer > body);
  assert.match(dialog.slice(body, footer), /id="op-radar-results"/);
  assert.doesNotMatch(dialog.slice(body, footer), /Star on GitHub|Fork on GitHub/);
  const footerHtml = dialog.slice(footer);
  assert.match(footerHtml, /role="note"/);
  assert.match(footerHtml, /not referrals/);
  assert.match(footerHtml, /No sign-up or GitHub action is required/);
  assert.match(footerHtml, /Optional/);
  assert.match(footerHtml, /href="https:\/\/github\.com\/ankit-parekh-io\/fde-nexus" target="_blank" rel="noopener noreferrer"/);
  assert.match(footerHtml, /href="https:\/\/github\.com\/ankit-parekh-io\/fde-nexus\/fork" target="_blank" rel="noopener noreferrer"/);
});

test('failed source postings expire individually even when another source refreshes', () => {
  const entries = [{ checkedAt: '2026-12-01' }, { checkedAt: '2026-12-14' }];
  assert.deepEqual(freshOpportunities(entries, Date.parse('2026-12-16T00:00:00Z')), [entries[1]]);
});
