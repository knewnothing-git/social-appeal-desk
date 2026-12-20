# Appeal Desk

An installable PWA that helps a user appeal a social media account suspension or content takedown, step by step, until a decision goes their way.

- Platforms: Instagram, Facebook, Threads, X, YouTube, TikTok, LinkedIn, Reddit, plus a generic option.
- Escalation ladder per case: in-app appeal → help-centre request → (India) Grievance Officer → Grievance Appellate Committee (gac.gov.in) → (Meta content) Oversight Board → (EU) Appeals Centre Europe → lawyer.
- Honesty gate: escalation only continues while the user states they did not break the rule (or were hacked). If they did, the app gives one reinstatement request instead.
- Appeal letter generated for each step, follow-up reminders, history, copy/paste backup.
- No backend. Data stays in the browser (localStorage).

## Run / deploy
**Vercel:** go to vercel.com/new, import `knewnothing-git/social-appeal-desk`, Framework Preset = Other, leave Build Command and Output Directory empty, Deploy. `vercel.json` sets `max-age=0, must-revalidate` on `/`, `/index.html` and `/sw.js`, and keeps `Service-Worker-Allowed: /` on `sw.js`.

**Releasing a change:** bump `V` in `sw.js` in the same commit as any change to a cached file (`index.html`, `manifest.json`, icons), and set `BUILD` in `index.html` to the same value. Installed copies then show "A new version is ready. Reload." The build number is shown in the Backup dialog.

Static files only. Serve the folder over HTTPS (e.g. GitHub Pages: Settings → Pages → Deploy from branch `main`, root). The service worker makes it installable and usable offline.

Local: `python3 -m http.server` then open http://localhost:8000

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
