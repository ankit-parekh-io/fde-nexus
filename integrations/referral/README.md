# Referral email setup

The careers page includes an optional repository support step and a private
email request. There is no external form provider. The button is hidden in
the visitor's browser only after a confirmed successful submission.

## Deploy

1. Sign in to the Google account that should send the notification at
   [Google Apps Script](https://script.google.com/home).
2. Create a standalone project and copy the contents of
   [Code.gs](Code.gs) into its editor.
3. In Project Settings, add the script property `REFERRAL_RECIPIENT` with
   your own destination email address.
4. Deploy > New deployment > Web app. Select Execute as me and access
   Anyone (including anonymous visitors, if permitted by your account).
   Authorize the MailApp scope when prompted.
5. Copy the deployed HTTPS `/exec` URL into `REFERRAL_ENDPOINT` in
   [job-referral.js](../../src/lib/job-referral.js). Increment the module
   version in opportunity-radar.js and its import version in main.js,
   and the main.js script version in index.html.
6. Publish through the existing GitHub Pages deployment.

## Acceptance

From a fresh private browser, open the careers page, choose Get a Job Referral,
continue past the optional support links, and submit an address you own. Verify
the email arrives in your inbox, Reply-To is that address, the popup displays
success and closes in three seconds, and the CTA remains hidden after reload.
Verify invalid addresses and an unavailable endpoint cannot show success.
Verify mobile layouts, keyboard focus, and reduced motion.

The browser uses a simple cross-origin POST and requires a readable JSON
success response; a deployment-specific CORS or authorization error must
be resolved before launch. Never treat an opaque response as success.
No real email delivery or deployed-browser acceptance is implied by unit tests.

## Abuse and privacy

The endpoint accepts no caller-controlled recipient or subject. It uses a
honeypot, script lock, 10-second global cooldown, a 20-request daily cap,
quota check, and daily email digest deduplication. These are basic protections,
not proof of mailbox ownership or robust bot prevention. An abusive caller
could exhaust the daily allowance; disable the deployment if abused.
No raw applicant address is written to localStorage or script properties.
The notification contains the address; review Gmail retention and disclose
the purpose to applicants. No referral is guaranteed and GitHub support is
optional. Do not publish a recipient credential or private token.
