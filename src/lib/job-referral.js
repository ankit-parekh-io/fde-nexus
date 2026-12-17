// Set this to your deployed Google Apps Script web app /exec URL.
export const REFERRAL_ENDPOINT = '';

const completedKey = 'fde-nexus.referral.completed.v1';

export function validReferralEmail(value) {
  return typeof value === 'string' && value.length <= 254 && /^[^\s@<>(),;:"\\]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/i.test(value);
}

export function validReferralEndpoint(value) {
  return typeof value === 'string' && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(value);
}

export async function sendReferral(email, trap, endpoint = REFERRAL_ENDPOINT, request = fetch) {
  if (!validReferralEmail(email) || trap || !validReferralEndpoint(endpoint)) throw new Error('Invalid request or unavailable service');
  const response = await request(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify({ email, website: trap }),
    credentials: 'omit',
    redirect: 'follow',
    signal: AbortSignal.timeout(20000)
  });
  if (!response.ok) throw new Error('Delivery not confirmed');
  const result = await response.json();
  if (result?.ok !== true) throw new Error('Delivery not confirmed');
}

export function referralMarkup(repo) {
  return `<dialog id="op-referral-dialog" class="op-radar-dialog op-referral-dialog" aria-labelledby="op-referral-title">
    <header class="op-dialog-head">
      <div class="op-dialog-heading">
        <span class="op-dialog-kicker">FDE NEXUS / REFERRAL DESK</span>
        <h2 id="op-referral-title">Your next career move.</h2>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" id="op-referral-close" aria-label="Close referral popup">Close ×</button>
    </header>
    <div class="op-dialog-body">
      <div id="op-referral-support">
        <p class="op-dialog-intro">Request referral assistance from the FDE Nexus maintainer. Support our open-source mission if you like.</p>
        <div class="op-referral-actions">
          <a class="btn btn-secondary" href="${repo}" target="_blank" rel="noopener noreferrer">☆ Star the repo</a>
          <a class="btn btn-secondary" href="${repo}/fork" target="_blank" rel="noopener noreferrer">⑂ Fork the repo</a>
        </div>
        <p class="op-radar-note">Both actions are optional and do not affect referral eligibility.</p>
        <button type="button" class="btn btn-primary" id="op-referral-continue">Continue to referral request →</button>
      </div>
      <form id="op-referral-form" hidden>
        <label for="op-referral-email">Your email address</label>
        <input type="email" id="op-referral-email" name="email" autocomplete="email" maxlength="254" required placeholder="you@example.com">
        <div class="op-referral-trap" aria-hidden="true"><label for="op-referral-website">Leave blank</label><input id="op-referral-website" name="website" tabindex="-1" autocomplete="off"></div>
        <p class="op-radar-note">Your email will be sent privately to the maintainer for a manual reply. A referral is not guaranteed.</p>
        <button type="submit" class="btn btn-primary" id="op-referral-submit">Submit referral request</button>
        <p id="op-referral-status" role="status" aria-live="polite"></p>
      </form>
      <div id="op-referral-success" class="op-referral-success" role="status" aria-live="polite" hidden>
        <span class="op-referral-thumb" aria-hidden="true">👍</span>
        <h3>You're all set!</h3>
        <p>Your referral request has been sent. The maintainer will review it and may reply by email.</p>
        <p class="op-radar-note">This popup will close automatically.</p>
      </div>
    </div>
  </dialog>`;
}

export function bindReferral() {
  const byId = id => document.getElementById(id);
  const open = byId('op-referral-open');
  const dialog = byId('op-referral-dialog');
  const support = byId('op-referral-support');
  const form = byId('op-referral-form');
  const email = byId('op-referral-email');
  const trap = byId('op-referral-website');
  const submit = byId('op-referral-submit');
  const status = byId('op-referral-status');
  const success = byId('op-referral-success');
  let pending = false;
  let completed = false;
  let timer;
  try { completed = localStorage.getItem(completedKey) === '1'; } catch { /* storage may be unavailable */ }
  open.hidden = completed;
  open.addEventListener('click', () => {
    support.hidden = false;
    form.hidden = true;
    success.hidden = true;
    status.textContent = '';
    dialog.showModal();
  });
  byId('op-referral-close').addEventListener('click', () => { if (!pending) dialog.close(); });
  dialog.addEventListener('cancel', event => { if (pending) event.preventDefault(); });
  dialog.addEventListener('close', () => {
    clearTimeout(timer);
    if (completed) {
      open.hidden = true;
      byId('op-radar-open').focus();
    } else {
      open.focus();
    }
  });
  byId('op-referral-continue').addEventListener('click', () => {
    support.hidden = true;
    form.hidden = false;
    submit.disabled = !validReferralEndpoint(REFERRAL_ENDPOINT);
    if (submit.disabled) status.textContent = 'Referral requests are not available yet.';
    email.focus();
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || completed || submit.disabled) return;
    const address = email.value.trim();
    if (!validReferralEmail(address)) {
      status.textContent = 'Enter a valid email address.';
      email.focus();
      return;
    }
    pending = true;
    submit.disabled = true;
    byId('op-referral-close').disabled = true;
    status.textContent = 'Sending your request…';
    try {
      await sendReferral(address, trap.value);
      completed = true;
      try { localStorage.setItem(completedKey, '1'); } catch { /* still hide for this visit */ }
      form.reset();
      form.hidden = true;
      success.hidden = false;
      if (dialog.isConnected) timer = setTimeout(() => dialog.close(), 3000);
    } catch {
      status.textContent = 'Delivery could not be confirmed. Please try again later.';
    } finally {
      pending = false;
      submit.disabled = completed;
      byId('op-referral-close').disabled = false;
    }
  });
}
