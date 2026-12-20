# Appeal Desk

An installable PWA that helps a user appeal a social media account suspension or content takedown, step by step, until a decision goes their way.

- Platforms: Instagram, Facebook, Threads, X, YouTube, TikTok, LinkedIn, Reddit, plus a generic option.
- Escalation ladder per case: in-app appeal → help-centre request → (India) Grievance Officer → Grievance Appellate Committee (gac.gov.in) → (Meta content) Oversight Board → (EU) Appeals Centre Europe → lawyer.
- Honesty gate: escalation only continues while the user states they did not break the rule (or were hacked). If they did, the app gives one reinstatement request instead.
- Appeal letter generated for each step, follow-up reminders, history, copy/paste backup.
- No backend. Data stays in the browser (localStorage).

## Run / deploy
**Vercel:** go to vercel.com/new, import `knewnothing-git/social-appeal-desk`, Framework Preset = Other, leave Build Command and Output Directory empty, Deploy. `vercel.json` sets no-cache on `sw.js`/`index.html` so updates reach installed apps.

Static files only. Serve the folder over HTTPS (e.g. GitHub Pages: Settings → Pages → Deploy from branch `main`, root). The service worker makes it installable and usable offline.

Local: `python3 -m http.server` then open http://localhost:8000

Appeal routes and links were checked in Dec 2026; platforms change them, so re-check periodically.
