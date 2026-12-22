import { esc } from './core.js';
import { referralMarkup, bindReferral } from './job-referral.js?v=1';
import { fetchSnapshot } from './opportunity-snapshot.js';

import { catalog, catalogReviewed } from '../data/opportunities.js';
export { catalog, catalogReviewed };

export function isCatalogFresh(now = Date.now(), reviewed = catalogReviewed) {
  const age = now - Date.parse(reviewed + 'T00:00:00Z');
  return Number.isFinite(age) && age >= 0 && age < 14 * 86400000;
}

export function freshOpportunities(entries = catalog, now = Date.now()) {
  return entries.filter(job => isCatalogFresh(now, job.checkedAt));
}

export function matchOpportunities({ region = 'all', level = 'all', remote = false } = {}, entries = catalog) {
  return entries.filter((job) => {
    const band = job.years === null ? 'unknown' : job.years <= 3 ? 'early' : job.years <= 7 ? 'mid' : 'senior';
    return (region === 'all' || job.region === region) && (level === 'all' || band === level) && (!remote || job.remote);
  });
}

export function opportunityBatch(matches, offset = 0) {
  return matches.slice(offset, offset + 2);
}

const repo = 'https://github.com/ankit-parekh-io/fde-nexus';
const radarArt = `<div class="op-radar-art" aria-hidden="true">
  <div class="op-radar-ring op-radar-ring-outer"></div>
  <div class="op-radar-ring op-radar-ring-middle"></div>
  <div class="op-radar-ring op-radar-ring-inner"></div>
  <div class="op-radar-cross"></div><div class="op-radar-sweep"></div>
  <span class="op-radar-signal op-radar-signal-one"></span>
  <span class="op-radar-signal op-radar-signal-two"></span>
  <span class="op-radar-signal op-radar-signal-three"></span>
  <span class="op-radar-core"></span>
</div>`;

export function radarHomeLink() {
  return '<a class="btn btn-secondary op-home-link" href="#/careers">◎ Explore FDE opportunities <span aria-hidden="true">↗</span></a>';
}

export function viewOpportunityRadar() {
  const available = freshOpportunities();
  const fresh = isCatalogFresh();
  return {
    title: 'Opportunity Radar',
    html: `<section class="section op-radar-page"><div class="container">
      <div class="op-radar-shell">
        <div class="op-radar-copy">
          <span class="eyebrow eyebrow-accent"><span class="dot"></span> FDE NEXUS / CAREER RADAR</span>
          <h1>Your next mission<br>is out there.</h1>
          <p class="lead">Discover Forward Deployed Engineering opportunities collected from public employer boards. Set your preferences, scan the catalog, and explore up to two employer postings at a time.</p>
          <div class="op-radar-metrics">
            <div><strong id="op-radar-count">${available.length}</strong><span>Catalog signals</span></div>
            <div><strong id="op-radar-regions">${new Set(available.map((job) => job.region)).size}</strong><span>Regions</span></div>
            <div><strong>02</strong><span>Per discovery</span></div>
          </div>
          <div class="op-referral-actions"><button type="button" class="btn btn-primary btn-lg" id="op-radar-open">◎ Scan for FDE opportunities</button><button type="button" class="btn btn-secondary btn-lg" id="op-referral-open">Get a Job Referral</button></div>
          <p class="op-radar-note">Free access · No account · No referral or eligibility guarantee</p>
        </div>
        <div class="op-radar-display">
          <div class="op-radar-display-label"><span>DISCOVERY SYSTEM</span><span id="op-radar-state">${fresh ? 'CATALOG READY' : 'UPDATE REQUIRED'}</span></div>
          ${radarArt}
          <p class="op-radar-note">Illustrative radar · Published catalog, not a live scan</p>
          <p class="op-radar-note">Catalog last updated: <time id="op-radar-updated" datetime="${catalogReviewed}">${catalogReviewed}</time></p>
        </div>
      </div>
      <div class="op-radar-footer">
        <div><h2>Prepare for your next mission</h2><p>Practice field scenarios and rehearse company interviews before you apply.</p><div class="btn-row"><a class="btn btn-secondary" href="#/playbooks">Interview playbooks</a><a class="btn btn-secondary" href="#/labs">Hands-on labs</a></div></div>
        <div><h2>Support the open-source mission</h2><p>GitHub support is always optional and never affects access to opportunities.</p><div class="btn-row"><a class="btn btn-secondary" href="${repo}" target="_blank" rel="noopener noreferrer">Star on GitHub</a><a class="btn btn-secondary" href="${repo}/fork" target="_blank" rel="noopener noreferrer">Fork on GitHub</a></div></div>
      </div>
      <dialog id="op-radar-dialog" class="op-radar-dialog" aria-labelledby="op-radar-title">
        <header class="op-dialog-head">
          <div class="op-dialog-heading">
            <span class="op-dialog-kicker"><span class="op-dialog-radar-mark" aria-hidden="true">◎</span> DISCOVERY SCAN</span>
            <h2 id="op-radar-title">Find your next signal.</h2>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="op-radar-close" aria-label="Close opportunity radar">Close <span aria-hidden="true">×</span></button>
        </header>
        <div class="op-dialog-body" role="region" aria-label="Opportunity filters and results" tabindex="0">
          <p class="op-dialog-intro">Discover fetches the latest published catalog. Next signals browse the same snapshot. Employers determine eligibility, locations and availability.</p>
          <div class="op-radar-filters">
            <label for="op-radar-region">Preferred region</label>
            <select id="op-radar-region"><option value="all">Worldwide</option><option value="europe">Europe</option><option value="us">United States</option><option value="india">India</option><option value="other">Other / multiple regions</option></select>
            <label for="op-radar-level">Experience requested in posting</label>
            <select id="op-radar-level"><option value="all">All experience levels</option><option value="early">0–3 years</option><option value="mid">4–7 years</option><option value="senior">8+ years</option><option value="unknown">Not classified</option></select>
            <label class="op-radar-check"><input type="checkbox" id="op-radar-remote"> Remote-listed roles only (regional restrictions may apply)</label>
            <button type="button" class="btn btn-primary" id="op-radar-scan">Discover opportunities</button>
          </div>
          <p id="op-radar-status" class="op-radar-note" role="status" aria-live="polite"></p>
          <div id="op-radar-results" class="op-radar-results"></div>
          <button type="button" class="btn btn-secondary" id="op-radar-next" hidden>Next signals →</button>
        </div>
        <footer class="op-dialog-foot">
          <div class="op-dialog-info" role="note" aria-label="Important information">
            <svg class="op-dialog-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="7.5" r=".6" fill="currentColor"/></svg>
            <div><strong>Good to know</strong><p>Direct employer links, not referrals. No sign-up or GitHub action is required.</p></div>
          </div>
          <div class="op-dialog-support">
            <div class="op-dialog-support-copy"><strong>Support FDE Nexus</strong><span>Optional · Always free to explore</span></div>
            <div class="op-dialog-support-actions">
              <a class="btn btn-secondary btn-sm op-dialog-star" href="${repo}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/></svg>Star on GitHub</a>
              <a class="btn btn-secondary btn-sm" href="${repo}/fork" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="12" cy="19" r="2.5"/><path d="M6 7.5V10a3 3 0 0 0 3 3h3m6-5.5V10a3 3 0 0 1-3 3h-3v3.5"/></svg>Fork on GitHub</a>
            </div>
          </div>
        </footer>
      </dialog>
      ${referralMarkup(repo)}
    </div></section>`,
    after: bindRadar
  };
}

function bindRadar() {
  bindReferral();
  const byId = (id) => document.getElementById(id);
  const dialog = byId('op-radar-dialog');
  const open = byId('op-radar-open');
  const status = byId('op-radar-status');
  const results = byId('op-radar-results');
  const next = byId('op-radar-next');
  let matches = [];
  let offset = 0;
  let snapshot = { reviewed: catalogReviewed, jobs: catalog };
  let sourceNote = '';
  let loading = false;
  const scanButton = byId('op-radar-scan');
  function showBatch() {
    const batch = opportunityBatch(matches, offset);
    status.textContent = sourceNote + (batch.length ? 'Showing ' + (offset + 1) + '–' + (offset + batch.length) + ' of ' + matches.length + ' catalog matches.' : 'No matching signals. Try a broader region or experience filter.');
    results.innerHTML = batch.map((job) => `<article class="op-job">
      <span class="eyebrow">${esc(job.company)}</span><h3>${esc(job.title)}</h3>
      <p>${esc(job.location)} · ${job.years === null ? 'Experience not classified' : esc(String(job.years)) + '+ years requested'}</p>
      <a class="btn btn-secondary btn-sm" href="${esc(job.url)}" target="_blank" rel="noopener noreferrer">View employer posting ↗</a>
      </article>`).join('');
    next.hidden = offset + batch.length >= matches.length;
  }
  let pendingRefresh = null;
  function refreshPublished() {
    if (pendingRefresh) return pendingRefresh;
    pendingRefresh = (async () => {
      try {
        const downloaded = await fetchSnapshot(new URL('../data/opportunities.json', import.meta.url));
        if (downloaded.reviewed < snapshot.reviewed || (snapshot.generatedAt && (!downloaded.generatedAt || Date.parse(downloaded.generatedAt) < Date.parse(snapshot.generatedAt)))) throw new Error('Catalog regression');
        snapshot = downloaded;
        sourceNote = snapshot.sources.some(row => !row.ok) ? 'Some employer feeds are unavailable. ' : '';
      } catch {
        sourceNote = 'Live catalog unavailable; using last known snapshot. ';
      } finally {
        pendingRefresh = null;
      }
      if (!dialog.isConnected) return;
      const available = freshOpportunities(snapshot.jobs);
      const fresh = isCatalogFresh(Date.now(), snapshot.reviewed);
      byId('op-radar-count').textContent = String(available.length);
      byId('op-radar-regions').textContent = String(new Set(available.map(job => job.region)).size);
      byId('op-radar-state').textContent = fresh ? (sourceNote ? 'SNAPSHOT AVAILABLE' : 'CATALOG READY') : 'UPDATE REQUIRED';
      const updated = byId('op-radar-updated');
      updated.dateTime = snapshot.generatedAt || snapshot.reviewed;
      updated.textContent = snapshot.generatedAt || snapshot.reviewed;
    })();
    return pendingRefresh;
  }
  async function scan() {
    if (loading) return;
    loading = true;
    scanButton.disabled = true;
    next.hidden = true;
    results.replaceChildren();
    status.textContent = 'Checking the published opportunity catalog…';
    const filters = { region: byId('op-radar-region').value, level: byId('op-radar-level').value, remote: byId('op-radar-remote').checked };
    try {
      await refreshPublished();
    } finally {
      loading = false;
      scanButton.disabled = false;
    }
    if (!dialog.isConnected) return;
    offset = 0;
    const available = freshOpportunities(snapshot.jobs);
    const fresh = isCatalogFresh(Date.now(), snapshot.reviewed);
    if (!fresh) {
      matches = [];
      status.textContent = sourceNote + 'This catalog needs a refresh. No stale postings are shown.';
      return;
    }
    matches = matchOpportunities(filters, available);
    showBatch();
  }
  // Refresh landing metrics too; concurrent discovery shares the in-flight request.
  byId('op-radar-state').textContent = 'CHECKING CATALOG';
  void refreshPublished();
  open.addEventListener('click', () => dialog.showModal());
  byId('op-radar-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => open.focus());
  byId('op-radar-scan').addEventListener('click', scan);
  next.addEventListener('click', () => {
    if (loading) return;
    if (!isCatalogFresh(Date.now(), snapshot.reviewed) || freshOpportunities(matches).length !== matches.length) { scan(); return; }
    offset += 2;
    showBatch();
    if (next.hidden) byId('op-radar-scan').focus();
  });
}
