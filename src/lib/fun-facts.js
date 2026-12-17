import { esc } from './core.js';
import { cinematicCovers } from '../data/fun-facts-covers.js';
import { funFacts, funCategories, filterFunFacts, FUN_FACT_PAGE_SIZE, funFactCounts } from '../data/fun-facts.js';
import { comicArt } from '../data/fun-facts-cast.js';
import { episodeNeighbors, relatedEpisodes, topicLabels } from '../data/fun-facts-topics.js';

const KEY = 'fde_fun_facts_saved';
const href = (a) => '#/fun-facts/' + a.slug;
const readSaved = () => {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(value) ? value.filter((slug) => funFacts.some((a) => a.slug === slug)) : [];
  } catch { return []; }
};
let saved = readSaved();
function toggleSaved(slug) {
  saved = saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug];
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* session-only fallback */ }
}
const avatarNames = { 'FDE Buddy': 'buddy', Steve: 'steve', Client: 'client', 'Security Officer': 'security' };
const meta = (a) => `<div class="ff-meta"><span class="ff-category">${esc(a.category)}</span><span>${a.minutes} min read</span><span>${esc(a.id)}</span></div>`;
function cover(a, detail = false, hero = false) {
  if (a.id === 'FF-001') return '<div class="ff-cover ff-chef"><img src="./assets/fun-facts/ff-001.webp" alt="Comic: an SDE chef cooks behind the scenes; an FDE chef also serves the customer and discusses customization." width="1100" height="825" decoding="async"></div>';
  if (!detail && Object.hasOwn(cinematicCovers, a.id)) return `<div class="ff-cover ff-cinematic"><img src="./assets/fun-facts/cinematic/${esc(cinematicCovers[a.id])}" alt="" width="712" height="531" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
  if (!detail && comicArt[a.id]) return `<div class="ff-cover ff-editorial"><img src="./assets/fun-facts/covers/${esc(a.id.toLowerCase())}.svg" alt="" width="640" height="360" loading="lazy" decoding="async"></div>`;
  const art = comicArt[a.id];
  if (art) {
    const description = detail ? art[0] + ': ' + art[4] + ' / ' + art[1] + ': ' + art[5] : '';
    return `<div class="ff-cover ff-illustrated"><img src="./assets/fun-facts/${esc(a.id.toLowerCase())}.svg" alt="${esc(description)}" width="600" height="300" loading="lazy" decoding="async"></div>`;
  }
  return `<div class="ff-cover"><div class="ff-poster"><span class="ff-poster-label">${esc(a.id)}</span><span class="ff-fallback-icon" aria-hidden="true">${esc(a.comic[0][1])}</span><strong>${esc(a.comic[0][2])}</strong></div></div>`;
}
function castAvatar(name) {
  const slug = Object.hasOwn(avatarNames, name) ? avatarNames[name] : null;
  return slug ? `<img class="ff-avatar-art" src="./assets/fun-facts/cast-${slug}.svg" width="32" height="32" alt="" decoding="async">` : esc(name[0]);
}
const saveButton = (a) => `<button type="button" class="ff-button ff-bookmark" data-ff-save="${esc(a.slug)}" aria-pressed="${saved.includes(a.slug)}" aria-label="Bookmark ${esc(a.title)}">${saved.includes(a.slug) ? '★ Saved' : '☆ Save'}</button>`;
const card = (a, featured = false) => `<article class="ff-card${featured ? ' ff-featured' : ''}"><a class="ff-card-link" href="${href(a)}">${cover(a)}<div class="ff-card-copy">${featured ? '<p class="ff-kicker">FEATURED EPISODE</p>' : ''}${meta(a)}<h2>${esc(a.title)}</h2><p>${esc(a.summary)}</p></div></a><div class="ff-card-actions"><a class="ff-read" href="${href(a)}" aria-label="Read episode ${esc(a.id)}">${featured ? 'Read the story' : 'Read episode'} <span aria-hidden="true">→</span></a>${saveButton(a)}</div></article>`;
function listView() {
  return { title: 'Fun Facts', html: `<section class="container ff-page ff-studio ff-aurora ff-art-v2" id="ff-page"><header class="ff-mast"><div><p class="ff-kicker">THE FDE CHRONICLES / ISSUE 01</p><h1>Fun <span>Facts.</span></h1><p>Real engineering lessons. Fictional disasters. Suspiciously familiar situations.</p><p class="ff-subline">Learn seriously. Laugh occasionally. Remember the lesson.</p></div><button type="button" class="ff-button" id="ff-random">↝ Surprise me</button></header><div class="ff-toolbar"><div class="ff-filters" role="group" aria-label="Filter episodes">${['all', ...funCategories].map((c) => `<button type="button" class="ff-button ff-filter" data-ff-category="${esc(c)}" aria-pressed="${c === 'all'}">${c === 'all' ? 'All episodes' : esc(c)} <span class="ff-filter-count" data-ff-count>${filterFunFacts(c).length}</span></button>`).join('')}<button type="button" class="ff-button ff-filter" id="ff-saved" aria-pressed="false">★ Bookmarks <span class="ff-filter-count" data-ff-count>${filterFunFacts('all', '', true, saved).length}</span></button></div><div class="ff-search-wrap"><label class="sr-only" for="ff-search">Find an episode</label><input id="ff-search" type="search" placeholder="Search stories…"></div></div><div id="ff-feature"></div><div class="ff-section-heading"><h2 id="ff-results-heading">More from the Chronicles</h2><p id="ff-count" class="ff-count" role="status"></p></div><div id="ff-grid" class="ff-grid" role="region" aria-labelledby="ff-results-heading"></div><div class="ff-pagination" id="ff-pagination" hidden><button type="button" class="ff-button ff-load-more" id="ff-load-more" aria-controls="ff-grid">Load more</button></div></section>`, after: bindList };
}
function bindList() {
  const root = document.getElementById('ff-page');
  const grid = document.getElementById('ff-grid');
  const feature = document.getElementById('ff-feature');
  const search = document.getElementById('ff-search');
  const savedButton = document.getElementById('ff-saved');
  const pagination = document.getElementById('ff-pagination');
  const loadMore = document.getElementById('ff-load-more');
  let category = 'all';
  let savedOnly = false;
  let limit = FUN_FACT_PAGE_SIZE;
  let results = [];
  function updatePagination() {
    const shown = Math.min(limit, results.length);
    document.getElementById('ff-count').textContent = 'Showing ' + shown + ' of ' + results.length + (results.length === 1 ? ' episode' : ' episodes');
    const next = Math.min(FUN_FACT_PAGE_SIZE, results.length - shown);
    pagination.hidden = next === 0;
    loadMore.textContent = 'Load more (' + next + ')';
  }
  function refresh(reset = false) {
    if (reset) limit = FUN_FACT_PAGE_SIZE;
    results = filterFunFacts(category, search.value, savedOnly, saved);
    const counts = funFactCounts(category, search.value, savedOnly, saved);
    root.querySelectorAll('[data-ff-category]').forEach((button) => {
      button.querySelector('[data-ff-count]').textContent = counts.categories[button.dataset.ffCategory];
    });
    savedButton.querySelector('[data-ff-count]').textContent = counts.bookmarks;
    const isDefault = category === 'all' && !search.value.trim() && !savedOnly;
    const featured = isDefault ? results[0] : null;
    feature.innerHTML = featured ? card(featured, true) : '';
    document.getElementById('ff-results-heading').textContent = featured ? 'More from the Chronicles' : 'Explore episodes';
    const visible = results.slice(0, limit);
    const remaining = featured ? visible.slice(1) : visible;
    grid.innerHTML = remaining.length ? remaining.map((a) => card(a)).join('') : featured ? '' : '<p class="ff-empty">No episodes match. Try another search or category.</p>';
    updatePagination();
  }
  function appendNextPage() {
    const previousCount = Math.min(limit, results.length);
    const next = results.slice(previousCount, previousCount + FUN_FACT_PAGE_SIZE);
    if (!next.length) return;
    const firstNewIndex = grid.children.length;
    limit += FUN_FACT_PAGE_SIZE;
    grid.insertAdjacentHTML('beforeend', next.map((a) => card(a)).join(''));
    updatePagination();
    grid.children[firstNewIndex]?.querySelector('.ff-card-link')?.focus();
  }
  root.addEventListener('click', (event) => {
    const filter = event.target.closest('[data-ff-category]');
    const bookmark = event.target.closest('[data-ff-save]');
    if (filter) {
      category = filter.dataset.ffCategory;
      root.querySelectorAll('[data-ff-category]').forEach((button) => button.setAttribute('aria-pressed', String(button === filter)));
      refresh(true);
    } else if (event.target.closest('#ff-saved')) {
      savedOnly = !savedOnly;
      savedButton.setAttribute('aria-pressed', String(savedOnly));
      refresh(true);
    } else if (event.target.closest('#ff-load-more')) {
      appendNextPage();
    } else if (bookmark) {
      const slug = bookmark.dataset.ffSave;
      toggleSaved(slug);
      refresh();
      const next = root.querySelector('[data-ff-save="' + CSS.escape(slug) + '"]');
      (next || savedButton).focus();
    } else if (event.target.closest('#ff-random')) {
      const pool = filterFunFacts(category, search.value, savedOnly, saved);
      const choices = pool.length ? pool : funFacts;
      location.hash = href(choices[Math.floor(Math.random() * choices.length)]);
    }
  });
  search.addEventListener('input', () => refresh(true));
  refresh();
}
function blockHtml([type, ...parts]) {
  if (type === 'say') {
    const buddy = parts[0] === 'FDE Buddy';
    return `<div class="ff-dialogue${buddy ? ' ff-buddy' : ''}"><span class="ff-avatar" aria-hidden="true">${castAvatar(parts[0])}</span><p class="ff-bubble"><strong>${esc(parts[0])}</strong>${esc(parts[1])}</p></div>`;
  }
  if (type === 'list') return `<ul class="ff-list">${parts.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
  return `<p>${esc(parts[0])}</p>`;
}
function storyBody(blocks) {
  let html = '';
  let inTalk = false;
  for (const block of blocks) {
    const isTalk = block[0] === 'say';
    if (isTalk && !inTalk) html += '<div class="ff-dialogues">';
    if (!isTalk && inTalk) html += '</div>';
    html += blockHtml(block);
    inTalk = isTalk;
  }
  return html + (inTalk ? '</div>' : '');
}
function sequenceNav(previous, next) {
  const link = (item, direction) => item ? `<a class="ff-sequence-link" href="${href(item)}" data-ff-direction="${direction}"><span>${direction === 'previous' ? '← Previous episode' : 'Next episode →'}</span><strong>${esc(item.title)}</strong></a>` : '';
  return `<nav class="ff-sequence" aria-label="Episode navigation">${link(previous, 'previous')}${link(next, 'next')}</nav>`;
}
function detailView(a) {
  const related = relatedEpisodes(a);
  const { previous, next } = episodeNeighbors(a);
  return { title: a.title, html: `<section class="container ff-page ff-detail ff-art-v2" id="ff-detail"><div class="ff-progress" aria-hidden="true"><span></span></div><a class="ff-back" href="#/fun-facts">← All Fun Facts</a><article class="ff-story"><header class="ff-article-head"><p class="ff-kicker">THE FDE CHRONICLES / ${esc(a.id)}</p><h1>${esc(a.title)}</h1><p class="ff-lead">${esc(a.summary)}</p><div class="ff-actions">${meta(a)}${saveButton(a)}<button type="button" class="ff-button" id="ff-share">Copy article link</button></div><p id="ff-share-status" role="status"></p><input id="ff-share-url" type="url" aria-label="Article link" readonly hidden></header>${Object.hasOwn(cinematicCovers, a.id) ? `<figure class="ff-hero-art">${cover(a, false, true)}<figcaption class="sr-only">Illustration for ${esc(a.title)}</figcaption></figure>` : ''}<div class="ff-reading"><figure class="ff-figure${a.id === 'FF-001' ? ' ff-hero-art' : ''}">${cover(a, true)}<figcaption class="ff-fiction">${a.id === 'FF-001' ? 'Original chef comic' : 'Original two-panel vector comic'} · A fictional field story for learning and laughs.</figcaption></figure><div class="ff-comic-notes">${a.comic.map(([label, , quote]) => `<p><strong>${esc(label)}:</strong> ${esc(quote)}</p>`).join('')}</div><div class="ff-prose">${storyBody(a.body)}</div><aside class="ff-takeaway"><p class="ff-kicker">THE LESSON BEHIND THE LAUGH</p><h2>The FDE takeaway</h2><p>${esc(a.takeaway)}</p></aside><p class="ff-punchline">${esc(a.punchline)}</p></div></article>${sequenceNav(previous, next)}<section class="ff-related" aria-label="Related episodes"><h2>More from the Chronicles</h2><div class="ff-grid">${related.map(({ item, shared }) => `<div class="ff-related-item"><p class="ff-related-reason">${shared.length ? `Related: ${esc(shared.map((tag) => topicLabels[tag]).join(' · '))}` : 'More field stories'}</p>${card(item)}</div>`).join('')}</div></section></section>`, after: () => bindDetail(a) };
}
function bindDetail(a) {
  const root = document.getElementById('ff-detail');
  const progress = root.querySelector('.ff-progress span');
  function updateProgress() {
    if (!root.isConnected) { window.removeEventListener('scroll', updateProgress); window.removeEventListener('resize', updateProgress); return; }
    const story = root.querySelector('.ff-story');
    const rect = story.getBoundingClientRect();
    const fraction = (window.innerHeight - rect.top) / Math.max(1, rect.height);
    progress.style.width = Math.max(0, Math.min(1, fraction)) * 100 + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  window.addEventListener('hashchange', () => { window.removeEventListener('scroll', updateProgress); window.removeEventListener('resize', updateProgress); }, { once: true });
  updateProgress();
  root.addEventListener('click', async (event) => {
    const bookmark = event.target.closest('[data-ff-save]');
    if (bookmark) {
      const slug = bookmark.dataset.ffSave;
      toggleSaved(slug);
      bookmark.setAttribute('aria-pressed', String(saved.includes(slug)));
      bookmark.textContent = saved.includes(slug) ? '★ Saved' : '☆ Save';
    }
    if (event.target.closest('#ff-share')) {
      const status = document.getElementById('ff-share-status');
      const url = new URL(href(a), location.href).href;
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = 'Article link copied.';
      } catch {
        const input = document.getElementById('ff-share-url');
        input.hidden = false;
        input.value = url;
        input.focus();
        input.select();
        status.textContent = 'Copy the selected article link.';
      }
    }
  });
}
export function viewFunFacts([slug]) {
  if (!slug) return listView();
  const article = funFacts.find((a) => a.slug === slug);
  return article ? detailView(article) : { title: 'Episode not found', html: '<section class="container ff-page"><h1>Episode not found</h1><p>This episode does not exist.</p><a class="btn btn-primary" href="#/fun-facts">All Fun Facts</a></section>' };
}
