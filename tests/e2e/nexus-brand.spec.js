import { test, expect } from '@playwright/test';

const palettes = ['sweet', 'graphite', 'forest'];
const rgb = (hex) => {
  const value = hex.trim().replace('#', '');
  return 'rgb(' + [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16)).join(', ') + ')';
};

async function selectTheme(page, name, value) {
  const panel = page.locator('#fde-theme-picker');
  if (!(await panel.isVisible())) await page.locator('#themeToggle').click();
  await panel.locator('label').filter({ has: page.locator('input[name="fde-' + name + '"][value="' + value + '"]') }).click();
}

async function assertBrand(page, palette, mode) {
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-palette', palette);
  await expect(root).toHaveAttribute('data-theme', mode);
  const tokens = await root.evaluate((el) => {
    const style = getComputedStyle(el);
    return Object.fromEntries(['--bg', '--accent', '--accent-strong', '--text-muted'].map((key) => [key, style.getPropertyValue(key).trim()]));
  });
  for (const selector of ['.header .brand-mark', '.footer-brand-mark']) {
    await expect(page.locator(selector)).toBeVisible();
    await expect(page.locator(selector + ' .nexus-ribbon-front')).toHaveCSS('fill', rgb(tokens['--accent']));
    await expect(page.locator(selector + ' .nexus-ribbon-back')).toHaveCSS('fill', rgb(tokens['--text-muted']));
    await expect(page.locator(selector + ' .nexus-ribbon-rail')).toHaveCSS('stroke', rgb(tokens['--accent-strong']));
  }
  for (const selector of ['.header .brand-name strong', '.footer-brand-name strong']) {
    await expect(page.locator(selector)).toHaveCSS('color', rgb(tokens['--accent']));
  }
  const href = await page.locator('link[rel="icon"]').getAttribute('href');
  expect(href).toMatch(/^data:image\/svg\+xml,/);
  const icon = decodeURIComponent(href);
  for (const color of Object.values(tokens)) expect(icon.toLowerCase()).toContain(color.toLowerCase());
}

for (const palette of palettes) {
  test('Nexus ribbon follows ' + palette + ' in light, dark and auto modes', async ({ page }) => {
    await page.goto('/');
    await selectTheme(page, 'palette', palette);
    for (const mode of ['light', 'dark']) {
      await selectTheme(page, 'mode', mode);
      await assertBrand(page, palette, mode);
    }
    await page.emulateMedia({ colorScheme: 'light' });
    await selectTheme(page, 'mode', 'system');
    await assertBrand(page, palette, 'light');
    await page.emulateMedia({ colorScheme: 'dark' });
    await assertBrand(page, palette, 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme-preference', 'system');
    await assertBrand(page, palette, 'dark');
  });
}

test('Nexus ribbon remains visible in a narrow responsive header', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  for (const palette of palettes) {
    await selectTheme(page, 'palette', palette);
    await selectTheme(page, 'mode', 'light');
    await assertBrand(page, palette, 'light');
    await selectTheme(page, 'mode', 'dark');
    await assertBrand(page, palette, 'dark');
    const dimensions = await page.locator('.header .brand').boundingBox();
    expect(dimensions).not.toBeNull();
    expect(dimensions.x + dimensions.width).toBeLessThanOrEqual(360);
  }
});


test('legacy Claude preference migrates to Sweet without changing mode', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('legacy-theme-seeded')) {
      localStorage.setItem('fde_palette', 'claude');
      localStorage.setItem('fde_theme', 'light');
      sessionStorage.setItem('legacy-theme-seeded', '1');
    }
  });
  await page.goto('/');
  await assertBrand(page, 'sweet', 'light');
  expect(await page.evaluate(() => localStorage.getItem('fde_palette'))).toBe('sweet');
  await page.reload();
  await assertBrand(page, 'sweet', 'light');
});

test('Sweet matches the Agenium core palette in both resolved modes', async ({ page }) => {
  await page.goto('/');
  await selectTheme(page, 'palette', 'sweet');
  for (const [mode, bg, accent, text] of [
    ['light', '#FDFDFD', '#6833E7', '#242037'],
    ['dark', '#15131C', '#B49AFF', '#FFFFFF']
  ]) {
    await selectTheme(page, 'mode', mode);
    const values = await page.locator('html').evaluate((el) => {
      const css = getComputedStyle(el);
      return ['--bg', '--accent', '--text'].map((key) => css.getPropertyValue(key).trim().toUpperCase());
    });
    expect(values).toEqual([bg, accent, text]);
    await assertBrand(page, 'sweet', mode);
  }
});
