# Module 4 — Cross-team Alignment/CRM

Owner: **Samantha Santos**.

## Getting started

1. The folder is already named `module-4-cross-team-alignment-crm` — build directly in it.
2. This module's links already point here in:
   - `index.html` (hub root)
   - `shared/topnav.js` (shared nav — editing it updates every module page at once)
3. Copy the structure of `modules/module-1-requirements-enhancements/` as a reference:
   - `index.html` — module page, must include `../../shared/styles.css` and mount the shared topnav
   - `app.js` — module logic
   - `data.js` — seed data
   - `style.css` — module-specific styles (don't touch `shared/styles.css` unless you're adding something genuinely reusable, and let the team know)
   - `summary.js` — a stub already exists; update it to feed the Hub overview with real stats once you have data (see CONTRIBUTING.md for the contract)

## Ground rules

- Don't modify files inside another participant's `modules/` folder.
- If you need to change anything in `shared/` (styles, users, storage, topnav), coordinate with the team first — it affects every module.
- Use your own `localStorage` key prefix (e.g. `pxa_module4_...`) so your data doesn't collide with other modules.
