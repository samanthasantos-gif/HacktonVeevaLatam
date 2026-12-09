# LatAm Product Hub

App built by the team for the Veeva LATAM Hackathon.

## What it is

An internal hub for the Product LATAM team: centralized access to day-to-day information,
visibility into each team member's work, and project status. The app is a collection of
independent modules, each with its own purpose, built by different members of the team.

Simple prototype: vanilla HTML/CSS/JS (no framework, no backend yet), designed to be easy to
understand and extend even without prior development experience. Data is stored in the browser's
`localStorage` (local prototype, does not persist across devices).

## Modules

| Module | Status | Owner |
|---|---|---|
| [Module 1: Requirements / Enhancements](modules/module-1-requirements-enhancements) | Implemented | Cin |
| [Module 2: Task/Workload Management](modules/module-2-task-workload-management) | Pending | Franco Conte |
| [Module 3: PTO Board](modules/module-3-pto-board) | Pending | Franco Conte |
| [Module 4: Cross-team Alignment/CRM](modules/module-4-cross-team-alignment-crm) | Pending | Samantha Santos |

See `docs/Modulo 1.rtf` for the original brief.

## How to run the app

No install or build step needed. Just a simple static server (modules use JS `import`, which
browsers block if you open the `.html` directly via `file://`):

```bash
python3 -m http.server 8080
# or: npx serve .
```

Then open `http://localhost:8080`.

## Users and permissions (prototype)

The user selector in the top bar simulates login. Available roles:

- **admin**: view, create, edit, delete
- **editor**: view, create, edit
- **viewer**: view only

Defined in `shared/users.js`. This is only a UI-level permissions simulation — there is no real
authentication yet.

## Design

Colors follow Veeva's own brand palette (navy + orange accent), defined as CSS variables in
`shared/styles.css`.

## Project structure

```
index.html                  # Main hub
shared/                     # Code and styles shared across modules
  styles.css
  users.js
  storage.js
  topnav.js
modules/
  module-1-requirements-enhancements/
  module-2-task-workload-management/
  module-3-pto-board/
  module-4-cross-team-alignment-crm/
docs/                       # Per-module briefs
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the team workflow.
