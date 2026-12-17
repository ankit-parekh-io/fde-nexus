import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validReferralEmail, validReferralEndpoint, sendReferral, referralMarkup } from '../../src/lib/job-referral.js';

const endpoint = 'https://script.google.com/macros/s/example-id/exec';

test('referral email validation rejects malformed and header-injection addresses', () => {
  assert.equal(validReferralEmail('person+jobs@example.com'), true);
  for (const value of ['', 'person@example', 'x@y.com\nBcc: z@example.com', 'x@@example.com', null, 'x@-example.com']) {
    assert.equal(validReferralEmail(value), false);
  }
});

test('referral endpoint is limited to deployed Apps Script web apps', () => {
  assert.equal(validReferralEndpoint(endpoint), true);
  for (const value of ['', 'http://script.google.com/macros/s/id/exec', 'https://script.google.com/macros/s/id/dev', 'https://example.com/exec']) {
    assert.equal(validReferralEndpoint(value), false);
  }
});

test('referral delivery requires positive acknowledgement', async () => {
  await sendReferral('person@example.com', '', endpoint, async (url, options) => {
    assert.equal(url, endpoint);
    assert.equal(options.method, 'POST');
    assert.equal(options.credentials, 'omit');
    assert.deepEqual(JSON.parse(options.body), { email: 'person@example.com', website: '' });
    return { ok: true, json: async () => ({ ok: true }) };
  });
  await assert.rejects(sendReferral('person@example.com', '', endpoint, async () => ({ ok: true, json: async () => ({ ok: false }) })));
  await assert.rejects(sendReferral('person@example.com', '', endpoint, async () => ({ ok: false })));
  await assert.rejects(sendReferral('person@example.com', '', endpoint, async () => { throw new Error('network'); }));
  await assert.rejects(sendReferral('person@example.com', 'bot', endpoint));
  await assert.rejects(sendReferral('bad', '', endpoint));
  await assert.rejects(sendReferral('person@example.com', '', ''));
});

test('referral dialog discloses optional support and starts with hidden form', () => {
  const html = referralMarkup('https://github.com/example/project');
  assert.match(html, /Both actions are optional/);
  assert.match(html, /id="op-referral-form" hidden/);
  assert.match(html, /id="op-referral-success".* hidden/);
  assert.match(html, /type="email"/);
});
