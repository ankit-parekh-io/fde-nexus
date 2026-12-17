import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { esc } from '../../src/lib/core.js';
import { cinematicCovers } from '../../src/data/fun-facts-covers.js';
import { viewFunFacts } from '../../src/lib/fun-facts.js';
import { funFacts, funCategories, filterFunFacts, FUN_FACT_PAGE_SIZE, funFactCounts } from '../../src/data/fun-facts.js';
import { funCast, comicArt } from '../../src/data/fun-facts-cast.js';
import { episodeTags, topicLabels, relatedEpisodes, episodeNeighbors } from '../../src/data/fun-facts-topics.js';

test('episodes have stable unique IDs, slugs, categories and learning content', () => {
  assert.ok(funFacts.length >= 25);
  for (const key of ['id', 'slug']) assert.equal(new Set(funFacts.map((a) => a[key])).size, funFacts.length);
  for (const a of funFacts) {
    assert.match(a.id, /^FF-\d{3}$/);
    assert.match(a.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(a.title && a.summary && a.topic && a.takeaway && a.punchline);
    assert.ok(Number.isInteger(a.minutes) && a.minutes > 0);
    assert.equal(a.comic.length, 2);
    for (const frame of a.comic) assert.ok(frame.length === 3 && frame.every(Boolean));
    assert.ok(a.body.length > 0);
    for (const [type, ...parts] of a.body) {
      assert.ok(['p', 'say', 'list'].includes(type));
      assert.ok(parts.every((p) => typeof p === 'string' && p.trim()));
      assert.ok(type === 'say' ? parts.length === 2 : type === 'p' ? parts.length === 1 : parts.length > 0);
    }
  }
});
test('search and categories compose with bookmarks', () => {
  assert.equal(filterFunFacts().length, funFacts.length);
  assert.ok(funCategories.every((c) => filterFunFacts(c).every((a) => a.category === c)));
  assert.equal(filterFunFacts('all', '  chef WAITER  ')[0].id, 'FF-001');
  assert.deepEqual(filterFunFacts('all', 'nonexistent phrase'), []);
  assert.deepEqual(filterFunFacts('all', '', true, []), []);
  assert.equal(filterFunFacts('Analogy', '', true, [funFacts[0].slug]).length, 1);
  assert.deepEqual(filterFunFacts('Meme', '', true, [funFacts[0].slug]), []);
});

test('hybrid listing and every reader retain episode content and local artwork', () => {
  const listing = viewFunFacts([]);
  assert.equal(listing.title, 'Fun Facts');
  assert.ok(!listing.html.includes('ff-cast-guide'));
  assert.ok(!listing.html.includes('Meet the recurring cast'));
  for (const id of ['ff-feature', 'ff-grid', 'ff-search', 'ff-random', 'ff-saved', 'ff-load-more']) {
    assert.ok(listing.html.includes('id="' + id + '"'));
  }
  for (const a of funFacts) {
    const view = viewFunFacts([a.slug]);
    assert.equal(view.title, a.title);
    assert.ok(!view.html.includes('ff-cast-guide'));
    for (const value of [a.title, a.summary, a.takeaway, a.punchline, ...a.body.flatMap((block) => block.slice(1)), ...a.comic.flatMap(([label, , quote]) => [label, quote])]) {
      assert.ok(view.html.includes(esc(value)), a.id + ': missing ' + value);
    }
    for (const label of ['All Fun Facts', 'Copy article link', 'The FDE takeaway', 'ff-related', 'ff-progress']) {
      assert.ok(view.html.includes(label), label);
    }
    for (const [, asset] of view.html.matchAll(/src="(\.\/assets\/fun-facts\/[^"\s]+)"/g)) {
      assert.ok(existsSync(new URL('../../' + asset.slice(2), import.meta.url)), asset);
    }
  }
  assert.equal(viewFunFacts(['missing']).title, 'Episode not found');
});

test('collection art, cast and topic recommendations are complete', () => {
  assert.equal(Object.keys(funCast).length, 4);
  for (const [i, a] of funFacts.entries()) {
    assert.equal(a.id, 'FF-' + String(i + 1).padStart(3, '0'));
    const tags = episodeTags[a.id];
    assert.ok(tags.length > 0 && tags.every((tag) => topicLabels[tag]));
    const matches = relatedEpisodes(a);
    assert.equal(matches.length, 2);
    assert.equal(new Set(matches.map(({ item }) => item.id)).size, 2);
    assert.ok(matches.every(({ item, shared }) => item.id !== a.id && shared.length > 0 && shared.every((tag) => tags.includes(tag))));
    assert.equal(episodeNeighbors(a).previous, funFacts[i - 1] || null);
    assert.equal(episodeNeighbors(a).next, funFacts[i + 1] || null);
    if (a.id !== 'FF-001') {
      assert.ok(comicArt[a.id]);
      assert.ok(existsSync(new URL('../../assets/fun-facts/' + a.id.toLowerCase() + '.svg', import.meta.url)));
    }
  }
});

test('five new analogies are indexed and illustrated', () => {
  const additions = funFacts.filter((a) => ['FF-021', 'FF-022', 'FF-023', 'FF-024', 'FF-025'].includes(a.id));
  assert.equal(additions.length, 5);
  assert.ok(additions.every((a) => a.category === 'Analogy' && comicArt[a.id]));
  assert.ok(filterFunFacts('Analogy').length >= 11);
  assert.equal(episodeNeighbors(funFacts.find((a) => a.id === 'FF-020')).next.id, 'FF-021');
});

test('each episode has a dedicated editorial cover without replacing the reader comic', () => {
  const covers = funFacts.map((a) => a.id === 'FF-001' ? 'ff-001.webp' : 'cinematic/' + cinematicCovers[a.id]);
  assert.deepEqual(Object.keys(cinematicCovers), funFacts.filter((a) => a.id !== 'FF-001').map((a) => a.id));
  assert.equal(new Set(covers).size, funFacts.length);
  const contents = covers.map((cover) => readFileSync(new URL('../../assets/fun-facts/' + cover, import.meta.url)).toString('base64'));
  assert.equal(new Set(contents).size, funFacts.length);
  for (const [index, a] of funFacts.entries()) {
    assert.ok(existsSync(new URL('../../assets/fun-facts/' + covers[index], import.meta.url)), a.id);
    const html = viewFunFacts([a.slug]).html;
    const hero = html.match(/<figure class="(?:ff-figure )?ff-hero-art">([\s\S]*?)<\/figure>/);
    assert.ok(hero, a.id + ': missing hero');
    assert.ok(hero[1].includes('/fun-facts/' + covers[index]), a.id + ': mismatched hero');
    if (a.id !== 'FF-001') {
      assert.equal(cinematicCovers[a.id], a.id.toLowerCase() + '.webp');
      assert.ok(html.includes('/fun-facts/' + a.id.toLowerCase() + '.svg'));
      const bytes = readFileSync(new URL('../../assets/fun-facts/' + covers[index], import.meta.url));
      assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
      assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    }
  }
});

test('filter counts reflect the full matching collection rather than page size', () => {
  assert.equal(FUN_FACT_PAGE_SIZE, 6);
  const initial = funFactCounts();
  assert.equal(initial.categories.all, funFacts.length);
  assert.equal(initial.categories.Analogy, 11);
  assert.equal(initial.bookmarks, 0);
  assert.equal(funCategories.reduce((sum, key) => sum + initial.categories[key], 0), funFacts.length);
  const saved = [funFacts[0].slug];
  const selected = funFactCounts('Analogy', '', true, saved);
  assert.equal(selected.categories.all, 1);
  assert.equal(selected.categories.Analogy, 1);
  assert.equal(selected.bookmarks, 1);
  assert.equal(funFactCounts('all', 'AI readiness').categories.all, 1);
  assert.equal(funFactCounts('all', 'nonexistent phrase').categories.all, 0);
});
