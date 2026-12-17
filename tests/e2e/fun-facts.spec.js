import { test, expect } from './fixtures.js';

test('twenty-five episodes, search, categories and direct reading', async ({ page }) => {
  await page.goto('#/fun-facts');
  await expect(page.locator('#ff-feature article')).toHaveCount(1);
  await expect(page.locator('#ff-grid article')).toHaveCount(5);
  await expect(page.locator('#ff-count')).toHaveText('Showing 6 of 25 episodes');
  await expect(page.locator('[data-ff-category="all"] [data-ff-count]')).toHaveText('25');
  await page.locator('[data-ff-category="Analogy"]').click();
  await expect(page.locator('#ff-grid article')).toHaveCount(6);
  await expect(page.locator('#ff-count')).toHaveText('Showing 6 of 11 episodes');
  await page.getByRole('link', { name: /From SDE to FDE/ }).click();
  await expect(page.locator('#app h1')).toHaveText(/Chef Who Became a Waiter/);
  await expect(page.getByRole('heading', { name: 'The FDE takeaway' })).toBeVisible();
  await expect(page.locator('#primaryNav').getByRole('link', { name: 'Fun Facts' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('link', { name: 'All Fun Facts' }).click();
  await page.getByRole('searchbox').fill('AI readiness');
  await expect(page.locator('#ff-grid article')).toHaveCount(1);
  await page.getByRole('searchbox').fill('not-a-real-episode');
  await expect(page.getByText('No episodes match.', { exact: false })).toBeVisible();
});
test('bookmarks persist and surprise opens an episode', async ({ page }) => {
  await page.goto('#/fun-facts');
  await page.getByRole('button', { name: /Bookmark From SDE to FDE/ }).click();
  await page.reload();
  await page.locator('#ff-saved').click();
  await expect(page.locator('#ff-grid article')).toHaveCount(1);
  await page.getByRole('button', { name: /Surprise me/ }).click();
  await expect(page).toHaveURL(/#\/fun-facts\/the-chef-who-became-a-waiter$/);
  await page.getByRole('button', { name: /Bookmark From SDE to FDE/ }).click();
  await expect(page.getByRole('button', { name: /Bookmark From SDE to FDE/ })).toHaveAttribute('aria-pressed', 'false');
  await page.goto('#/fun-facts/missing');
  await expect(page.getByRole('heading', { name: 'Episode not found' })).toBeVisible();
});

test('hybrid artwork, journal layout and sharing work on every episode', async ({ page }) => {
  await page.goto('#/fun-facts');
  while (await page.locator('#ff-load-more').isVisible()) await page.locator('#ff-load-more').click();
  const episodes = await page.locator('#ff-page .ff-card-link').evaluateAll((items) => items.map((item) => ({ link: item.getAttribute('href'), image: item.querySelector('.ff-cover img').getAttribute('src') })));
  expect(new Set(episodes.map((item) => item.link)).size).toBe(25);
  expect(episodes.filter((item) => item.image.includes('/cinematic/'))).toHaveLength(24);
  test.setTimeout(150000);
  for (const { link, image } of episodes) {
    await page.goto(link);
    const hero = page.locator('.ff-hero-art img');
    await expect(hero).toHaveAttribute('src', image);
    await hero.scrollIntoViewIfNeeded();
    await expect.poll(() => hero.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
    await page.locator('.ff-reading .ff-figure img').scrollIntoViewIfNeeded();
    await expect(page.locator('.ff-article-head h1')).toBeVisible();
    await expect(page.locator('.ff-reading .ff-figure img')).toBeVisible();
    await expect.poll(() => page.locator('.ff-reading .ff-figure img').evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.ff-dialogues').first()).toBeVisible();
    await expect(page.locator('.ff-cast-guide')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'The FDE takeaway' })).toBeVisible();
    await expect(page.locator('.ff-related article')).toHaveCount(2);
    await expect(page.locator('.ff-related-reason').first()).toContainText('Related:');
    await page.getByRole('button', { name: 'Copy article link' }).click();
    await expect(page.locator('#ff-share-status')).toHaveText(/Article link copied|Copy the selected article link/);
  }
});
test('hybrid has no horizontal overflow across responsive sizes', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    for (const route of ['#/fun-facts', '#/fun-facts/the-chef-who-became-a-waiter']) {
      await page.goto(route);
      await expect(page.locator('#app h1')).toBeVisible();
      expect(await page.locator('.ff-page').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    }
  }
});

test('sequential navigation works without changing existing routes', async ({ page }) => {
  await page.goto('#/fun-facts');
  await expect(page.locator('.ff-cast-guide')).toHaveCount(0);
  await expect(page.getByText('Meet the recurring cast', { exact: false })).toHaveCount(0);
  await page.goto('#/fun-facts/the-chef-who-became-a-waiter');
  await expect(page.locator('[data-ff-direction="previous"]')).toHaveCount(0);
  await page.locator('[data-ff-direction="next"]').click();
  await expect(page).toHaveURL(/can-we-ship-your-machine$/);
  await page.locator('[data-ff-direction="previous"]').click();
  await expect(page).toHaveURL(/the-chef-who-became-a-waiter$/);
  await page.goto('#/fun-facts/best-code-is-no-code');
  await page.locator('[data-ff-direction="next"]').click();
  await expect(page).toHaveURL(/api-contract-restaurant-menu$/);
  await page.goto('#/fun-facts/vector-search-librarian');
  await expect(page.locator('[data-ff-direction="next"]')).toHaveCount(0);
  await expect(page.locator('[data-ff-direction="previous"]')).toBeVisible();
});

test('Aurora Stack covers are unique and follow the active theme palette', async ({ page }) => {
  await page.goto('#/fun-facts');
  while (await page.locator('#ff-load-more').isVisible()) await page.locator('#ff-load-more').click();
  const images = page.locator('#ff-page .ff-card .ff-cover img');
  await expect(images).toHaveCount(25);
  const sources = await images.evaluateAll((items) => items.map((item) => item.getAttribute('src')));
  expect(new Set(sources).size).toBe(25);
  expect(sources.filter((src) => src.includes('/cinematic/'))).toHaveLength(24);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
  for (const palette of ['sweet', 'graphite', 'forest']) {
    for (const mode of ['light', 'dark']) {
      await page.locator('html').evaluate((html, setting) => {
        html.dataset.palette = setting.palette;
        html.dataset.theme = setting.mode;
      }, { palette, mode });
      const colors = await page.locator('.ff-card').first().evaluate((el) => {
        const probe = document.createElement('span');
        probe.style.color = 'var(--text)';
        el.append(probe);
        const expected = getComputedStyle(probe).color;
        probe.remove();
        return { actual: getComputedStyle(el.querySelector('h2')).color, expected };
      });
      expect(colors.actual).toBe(colors.expected);
      expect(await page.locator('.ff-page').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
    }
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.ff-card').first().hover();
  expect(await page.locator('.ff-card').first().evaluate((el) => getComputedStyle(el).transform)).toBe('none');
});

test('Aurora V2 keeps compact filters and article actions aligned', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('#/fun-facts');
  const filters = await page.locator('.ff-filters button').evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().top));
  expect(new Set(filters).size).toBe(1);
  expect(await page.locator('.ff-filters').evaluate((el) => getComputedStyle(el).flexWrap)).toBe('nowrap');
  const columns = await page.locator('#ff-grid').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
  expect(columns).toBe(2);
  const actions = await page.locator('#ff-feature .ff-card-actions > *').evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().top + item.getBoundingClientRect().height / 2)));
  expect(new Set(actions).size).toBe(1);
});

test('counted filters and progressive loading compose with search and bookmarks', async ({ page }) => {
  await page.goto('#/fun-facts');
  const cards = page.locator('#ff-page .ff-card-link');
  const more = page.locator('#ff-load-more');
  const status = page.locator('#ff-count');
  await expect(cards).toHaveCount(6);
  await expect(page.locator('#ff-saved [data-ff-count]')).toHaveText('0');
  await expect(more).toHaveText('Load more (6)');
  const initial = await cards.evaluateAll((items) => items.map((item) => item.getAttribute('href')));
  for (const count of [12, 18, 24, 25]) {
    await more.click();
    await expect(cards).toHaveCount(count);
    await expect(status).toHaveText('Showing ' + count + ' of 25 episodes');
  }
  await expect(more).toBeHidden();
  const all = await cards.evaluateAll((items) => items.map((item) => item.getAttribute('href')));
  expect(new Set(all).size).toBe(25);
  expect(all.slice(0, 6)).toEqual(initial);
  await page.locator('[data-ff-category="Analogy"]').click();
  await expect(cards).toHaveCount(6);
  await expect(page.locator('[data-ff-category="Analogy"] [data-ff-count]')).toHaveText('11');
  await expect(more).toHaveText('Load more (5)');
  await more.click();
  await expect(cards).toHaveCount(11);
  await expect(more).toBeHidden();
  await page.locator('[data-ff-category="all"]').click();
  await page.getByRole('searchbox').fill('AI readiness');
  await expect(cards).toHaveCount(1);
  await expect(page.locator('[data-ff-category="all"] [data-ff-count]')).toHaveText('1');
  await expect(more).toBeHidden();
  await page.getByRole('searchbox').fill('');
  await expect(cards).toHaveCount(6);
  await page.getByRole('button', { name: /Bookmark From SDE to FDE/ }).click();
  await expect(page.locator('#ff-saved [data-ff-count]')).toHaveText('1');
  await page.locator('#ff-saved').click();
  await expect(cards).toHaveCount(1);
  await expect(page.locator('[data-ff-category="all"] [data-ff-count]')).toHaveText('1');
  await page.getByRole('button', { name: /Bookmark From SDE to FDE/ }).click();
  await expect(cards).toHaveCount(0);
  await expect(page.locator('#ff-saved [data-ff-count]')).toHaveText('0');
  await expect(status).toHaveText('Showing 0 of 0 episodes');
});
