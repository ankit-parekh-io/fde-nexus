import { test, expect, ROUTES } from './fixtures.js';

test.describe('every route renders', () => {
  for (const route of ROUTES) {
    test(route, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('#app h1').first()).toBeVisible();
      await expect(page).toHaveTitle(/· FDE Nexus$/);
    });
  }
});

test('unknown routes show a not-found view', async ({ page }) => {
  await page.goto('#/does-not-exist');
  await expect(page.locator('#app')).toContainText("That page doesn't exist");
  await expect(page.locator('#app a[href="#/"]').first()).toBeVisible();
});

test('primary navigation reaches each section and marks it current', async ({ page }) => {
  await page.goto('#/');
  for (const [label, hash] of [['Journey', '#/journey'], ['Labs', '#/labs'], ['Library', '#/library'], ['Playbooks', '#/playbooks'], ['Fun Facts', '#/fun-facts']]) {
    await page.locator('#primaryNav').getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`${hash.replace('/', '\\/')}$`));
    await expect(page.locator('#primaryNav').getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page');
  }
});

test('project support and related repositories are linked', async ({ page }) => {
  await page.goto('#/');
  await expect(page.getByRole('link', { name: 'Star this project on GitHub' })).toHaveAttribute('href',
    'https://github.com/ankit-parekh-io/fde-nexus');
  const hrefs = await page.locator('a').evaluateAll((as) => as.map((a) => a.href));
  for (const url of [
    'https://github.com/ankit-parekh-io/fde-nexus',
    'https://github.com/ankit-parekh-io/contributor-ops',
    'https://github.com/ankit-parekh-io/angular-ai-copilot-starter',
    'https://github.com/ankit-parekh-io/ngx-copilot-platform'
  ]) expect(hrefs).toContain(url);
});

test('external links open safely in a new tab', async ({ page }) => {
  await page.goto('#/library');
  const bad = await page.locator('a[target="_blank"]').evaluateAll((as) =>
    as.filter((a) => !/noopener/.test(a.rel)).map((a) => a.href));
  expect(bad).toEqual([]);
});

test('skip link moves focus to the main content', async ({ page }) => {
  await page.goto('#/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
});

test('ships a strict Content-Security-Policy with no inline script', async ({ page }) => {
  // Any CSP violation is logged as a console error, which the shared fixture turns into a failure.
  await page.goto('#/library');
  const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
  expect(csp).toContain("default-src 'none'");
  expect(csp).toMatch(/script-src 'self'(;|$)/);
  expect(await page.locator('head script:not([src])').count()).toBe(0);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('explains that JavaScript is needed and links the guides', async ({ page }) => {
    await page.goto('#/');
    await expect(page.locator('#app h1')).toHaveText(/needs JavaScript/);
    await expect(page.locator('#app a[href*="docs/guides"]')).toBeVisible();
  });
});
