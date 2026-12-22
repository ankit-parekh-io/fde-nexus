import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { catalog, catalogReviewed } from '../fixtures/opportunity-catalog.js';

const fixture = readFileSync(new URL('../fixtures/opportunity-catalog.js', import.meta.url), 'utf8');
test.beforeEach(async ({ page }) => {
  await page.route('**/src/data/opportunities.js', route => route.fulfill({ contentType: 'application/javascript', body: fixture }));
  await page.route('**/src/data/opportunities.json', route => route.fulfill({ json: { schemaVersion: 1, reviewed: catalogReviewed, generatedAt: null, sources: [], jobs: catalog } }));
});

test('career radar discovers two employer links and restores focus on close', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-15T00:00:00Z'));
  await page.goto('./');
  await page.getByRole('link', { name: /Explore FDE opportunities/ }).click();
  await expect(page).toHaveURL(/#\/careers$/);
  const open = page.getByRole('button', { name: /Scan for FDE opportunities/ });
  await open.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Discover opportunities' }).click();
  await expect(dialog.getByRole('link', { name: /View employer posting/ })).toHaveCount(2);
  await expect(dialog.getByRole('status')).toContainText('Showing 1–2');
  await dialog.getByRole('button', { name: /Next signals/ }).click();
  await expect(dialog.getByRole('status')).toContainText('Showing 3–4');
  await dialog.getByLabel('Preferred region').selectOption('india');
  await dialog.getByLabel('Experience requested in posting').selectOption('senior');
  await dialog.getByRole('button', { name: 'Discover opportunities' }).click();
  await expect(dialog.getByRole('status')).toContainText('No matching signals');
  await expect(dialog.getByRole('link', { name: /View employer posting/ })).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
  await expect(open).toBeFocused();
});

test('expired catalog does not show stale job links', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-29T00:00:00Z'));
  await page.goto('./#/careers');
  await page.getByRole('button', { name: /Scan for FDE opportunities/ }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Discover opportunities' }).click();
  await expect(dialog.getByRole('status')).toContainText('needs a refresh');
  await expect(dialog.getByRole('link', { name: /View employer posting/ })).toHaveCount(0);
});

for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 720 }]) {
  test('discovery chrome remains visible while results scroll at ' + viewport.width + 'px', async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.clock.setFixedTime(new Date('2026-12-15T00:00:00Z'));
    await page.goto('./#/careers');
    const open = page.getByRole('button', { name: /Scan for FDE opportunities/ });
    await open.click();
    const dialog = page.getByRole('dialog');
    const body = dialog.getByRole('region', { name: 'Opportunity filters and results' });
    const header = dialog.locator('.op-dialog-head');
    const footer = dialog.locator('.op-dialog-foot');
    const star = dialog.getByRole('link', { name: 'Star on GitHub' });
    const fork = dialog.getByRole('link', { name: 'Fork on GitHub' });
    await expect(star).toBeInViewport();
    await expect(fork).toBeInViewport();
    await expect(dialog.getByRole('note', { name: 'Important information' })).toContainText('not referrals');
    await expect(star).toHaveAttribute('href', 'https://github.com/ankit-parekh-io/fde-nexus');
    await expect(fork).toHaveAttribute('href', 'https://github.com/ankit-parekh-io/fde-nexus/fork');
    await dialog.getByRole('button', { name: 'Discover opportunities' }).click();
    await expect(dialog.getByRole('link', { name: /View employer posting/ })).toHaveCount(2);
    await body.evaluate((el) => { el.scrollTop = 0; });
    const headerBefore = await header.boundingBox();
    const footerBefore = await footer.boundingBox();
    const scrollTop = await body.evaluate((el) => {
      el.scrollTop = el.scrollHeight;
      return el.scrollTop;
    });
    expect(scrollTop).toBeGreaterThan(0);
    expect(await header.boundingBox()).toEqual(headerBefore);
    expect(await footer.boundingBox()).toEqual(footerBefore);
    await expect(star).toBeInViewport();
    await expect(fork).toBeInViewport();
    await dialog.getByRole('button', { name: 'Close opportunity radar' }).click();
    await expect(dialog).not.toBeVisible();
    await expect(open).toBeFocused();
  });
}

test('V3 discovery requests the published JSON; Next Signals reuses it', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-15T00:00:00Z'));
  const url = '**/src/data/opportunities.json';
  const first = page.waitForResponse(url);
  await page.goto('./#/careers');
  await first;
  await expect(page.locator('#op-radar-state')).toHaveText('CATALOG READY');
  await page.getByRole('button', { name: /Scan for FDE opportunities/ }).click();
  const dialog = page.getByRole('dialog');
  const requests = [];
  page.on('request', request => {
    if (request.url().endsWith('/src/data/opportunities.json')) requests.push(request.url());
  });
  await dialog.getByRole('button', { name: 'Discover opportunities' }).click();
  await expect(dialog.getByRole('status')).toContainText('Showing 1–2');
  expect(requests.length).toBe(1);
  await dialog.getByRole('button', { name: /Next signals/ }).click();
  await expect(dialog.getByRole('status')).toContainText('Showing 3–4');
  expect(requests.length).toBe(1);
  await page.unroute(url);
  await page.route(url, route => route.fulfill({ status: 503, body: 'Unavailable' }));
  await dialog.getByRole('button', { name: 'Discover opportunities' }).click();
  await expect(dialog.getByRole('status')).toContainText('Live catalog unavailable; using last known snapshot');
  await expect(dialog.getByRole('link', { name: /View employer posting/ })).toHaveCount(2);
});
