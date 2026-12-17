// Copy into Google Apps Script. Set REFERRAL_RECIPIENT in Script properties.
// Public endpoint: fixed recipient, daily cap, cooldown, deduplication, honeypot.
// No applicant email is stored in script properties (only a daily digest).
function doPost(e) {
  var lock = LockService.getScriptLock();
  var acquired = false;
  try {
    var raw = e && e.postData && e.postData.contents;
    if (!raw || raw.length > 2048) return referralResult_(false);
    var data = JSON.parse(raw);
    if (!data || typeof data.email !== 'string' || data.website !== '') return referralResult_(false);
    var email = data.email.trim();
    if (email.length > 254 || !/^[^\s@<>(),;:"\\]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,63}$/i.test(email)) return referralResult_(false);
    acquired = lock.tryLock(5000);
    if (!acquired) return referralResult_(false);
    var props = PropertiesService.getScriptProperties();
    var recipient = props.getProperty('REFERRAL_RECIPIENT');
    if (!recipient) return referralResult_(false);
    var now = Date.now();
    var day = Utilities.formatDate(new Date(now), 'UTC', 'yyyy-MM-dd');
    var state = JSON.parse(props.getProperty('REFERRAL_STATE') || '{}');
    if (state.day !== day) state = { day: day, sent: [], last: 0 };
    var digest = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, email.toLowerCase()));
    if (state.sent.indexOf(digest) !== -1) return referralResult_(true);
    if (state.sent.length >= 20 || now - state.last < 10000 || MailApp.getRemainingDailyQuota() < 1) return referralResult_(false);
    MailApp.sendEmail({
      to: recipient,
      replyTo: email,
      subject: 'New FDE Nexus Referral Request',
      body: 'A new referral request has been submitted.\n\nApplicant email: ' + email + '\nSource: FDE Nexus — Opportunity Radar\n\nReply directly to this email to share the relevant referral link.',
      name: 'FDE Nexus Referral Desk'
    });
    state.sent.push(digest);
    state.last = now;
    props.setProperty('REFERRAL_STATE', JSON.stringify(state));
    return referralResult_(true);
  } catch (error) {
    return referralResult_(false);
  } finally {
    if (acquired) lock.releaseLock();
  }
}

function referralResult_(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
