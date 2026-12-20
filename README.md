# Appeal Desk

An installable PWA that helps a user appeal a social media account suspension or content takedown, step by step, until a decision goes their way.

- Platforms: Instagram, Facebook, Threads, X, YouTube, TikTok, LinkedIn, Reddit, plus a generic option.
- Escalation ladder per case: in-app appeal → help-centre request → (India) Grievance Officer → Grievance Appellate Committee (gac.gov.in) → (Meta content) Oversight Board → (EU) Appeals Centre Europe → lawyer.
- Honesty gate: escalation only continues while the user states they did not break the rule (or were hacked). If they did, the app gives one reinstatement request instead.
- Appeal letter generated for each step, follow-up reminders, history, copy/paste backup.
- Local-first: cases live in this browser and the app works with no account and no network. Signing in with Google or GitHub adds an optional synced copy on Supabase, one row per user.

## Run / deploy
**Vercel:** go to vercel.com/new, import `knewnothing-git/social-appeal-desk`, Framework Preset = Other, leave Build Command and Output Directory empty, Deploy. `vercel.json` sets `max-age=0, must-revalidate` on `/`, `/index.html` and `/sw.js`, and keeps `Service-Worker-Allowed: /` on `sw.js`.

**Releasing a change:** bump `V` in `sw.js` in the same commit as any change to a cached file (`index.html`, `manifest.json`, icons), and set `BUILD` in `index.html` to the same value. Installed copies then show "A new version is ready. Reload." The build number is shown in the Backup dialog.

Static files only. Serve the folder over HTTPS (e.g. GitHub Pages: Settings → Pages → Deploy from branch `main`, root). The service worker makes it installable and usable offline.

Local: `python3 -m http.server` then open http://localhost:8000

## Setup

The Supabase project (`tufnkierxcclfdmuazzd`, Mumbai / ap-south-1), the Google and GitHub sign-in providers, the Site URL and the redirect allow list (`https://social-appeal-desk.vercel.app`) already exist. What is left:

1. **Create the table.** Run [`supabase/schema.sql`](supabase/schema.sql) once in the Supabase SQL editor. Until it is run, signing in works but the Sync dialog says "Not synced".
2. **Local testing (optional).** Add `http://localhost:8000` to Authentication → URL Configuration → Redirect URLs.
3. **Keep-alive secrets.** In GitHub → Settings → Secrets and variables → Actions, add `SUPABASE_URL` (`https://tufnkierxcclfdmuazzd.supabase.co`) and `SUPABASE_ANON_KEY` (the publishable key in `index.html`). Both are public by design. Then run Actions → keepalive → Run workflow once.
4. **Publish the Google consent screen** once the SQL is in and sign-in works (see below).

**supabase-js version:** pinned to `2.120.1` (`SJS` in `index.html`), loaded only when someone signs in, from `https://esm.sh/@supabase/supabase-js@2.120.1`, falling back to `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/+esm`. Change both by editing `SJS`.

**Google sign-in caveat.** Google's consent screen is in Testing. Any Google account can sign in because only basic scopes are requested, but Google shows a testing warning on each sign-in and the authorisation expires after seven days. Publishing the app in Google Cloud removes both and needs no review for basic scopes. GitHub sign-in has neither limitation.

**Keep-alive.** Supabase Free pauses a project after about a week with no activity. `.github/workflows/keepalive.yml` queries the `cases` table every three days. Because `schema.sql` revokes all access from the anon role, that query returns HTTP 401 with Postgres error 42501 rather than 200; the workflow treats either as success, since both are answered by the database. GitHub disables scheduled workflows after 60 days without a commit; it emails first, and re-enabling is one click. (`*/3` restarts at each month boundary, so the gap across a month end can be 1-3 days.)

## Privacy

- **Without signing in,** nothing is stored anywhere but this browser's local storage. The app makes no request to Supabase and does not even download the sign-in library.
- **When you sign in,** everything in your cases is copied to Supabase: the platform and handle, the email on the account, what happened and when, the reason the platform gave, the facts and evidence notes you typed, and the history of each step. Supabase also holds your sign-in email and provider (Google or GitHub).
- **Where it goes:** one row per user in a Supabase Postgres database in Mumbai (ap-south-1).
- **Who can read it:** only the signed-in account. Row-level security in the database enforces that, not the app; the public key on its own can read and write nothing.
- **Deleting it:** Sync → Delete my data removes your row from the server. Clearing the cases in this browser is a separate, second confirmation.
- **Backups** made with the Backup button are unencrypted plain text. Keep them somewhere private.
- **Known limitation:** sync is last write wins per user; if two devices edit at the same moment, one device's change is lost.

## What each route looks like today

Checked 20 Dec 2026. "Not verified" means the platform's help site blocks automated checks, so the app tells the user to follow their own notice. Platforms change these routes; re-check and update the `P` presets in `index.html`.

| Platform | What exists today | What is closed | India Grievance Officer (gac.gov.in list) | Checked |
|---|---|---|---|---|
| Instagram | In-app review only if the disabled notice still offers it | Once permanently disabled, the screen says "You cannot request another review of this decision". The Help Centre account-disabled form is retired. Oversight Board needs an active account. | help.meta.com/requests/1371776380779082/ (needs a signed-in Meta account; file from another Meta account and name the disabled handle) | 20 Dec 2026 |
| Facebook | In-app review if the notice offers it (wording not verified) | Disabled-account form treated as retired (not verified). Oversight Board needs an active account. | Same Meta form as Instagram | 20 Dec 2026 |
| Threads | Follows the Instagram account's notice (not verified) | No separate form | Not on the list; find on Meta's own India page | 20 Dec 2026 |
| X | Log in, then appeal form help.x.com/forms/general?subtopic=suspended | No route described if you cannot log in | help.x.com/en/rules-and-policies/x-india#item1 | 20 Dec 2026 |
| YouTube | Studio appeal; fallback form support.google.com/accounts/contact/suspended?p=youtube | 1-year limit, max two appeals in that year | support-in@google.com | 20 Dec 2026 |
| TikTok | In-app Appeal on the ban notice (not verified) | — | Not on the list; find on TikTok's own India page | 20 Dec 2026 |
| LinkedIn | Restriction notice + ID verification, LinkedIn Help (not verified) | — | tmampilly@linkedin.com | 20 Dec 2026 |
| Reddit | Appeal via instructions in the inbox ban notification, within 6 months | No second route described | Not on the list | 20 Dec 2026 |
| Appeals Centre Europe (EU) | Free review for Facebook, Instagram, Threads, TikTok, YouTube, Pinterest, Google Maps; decision under 6 months old | Hacked, fake/bot/ban-evasion, linked-account, impersonation, copyright, under-age, ID-verification cases | — | 20 Dec 2026 |
| GAC (India) | Appeal against the Grievance Officer's decision at gac.gov.in, within 30 days of the Grievance Officer's decision; the no-reply route is in the IT Rules, not the FAQ | FAQ does not say whether account bans are covered | — | 20 Dec 2026 |
