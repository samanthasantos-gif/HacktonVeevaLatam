# How to contribute

We're 3 participants, each owning one or more modules (Cintya: Module 1, Franco Conte: Modules 2
and 3, Samantha Santos: Module 4). To avoid stepping on each other's work:

## Ground rules

1. Only work inside your own folder under `modules/`. Don't edit another participant's module
   folder.
2. If you need to touch anything in `shared/` (styles, users, topnav, storage), tell the team
   first — those files are used by every module.
3. Each module uses its own `localStorage` key prefix (e.g. `pxa_module1_...`,
   `pxa_module2_...`) so data doesn't collide between modules.
4. Work on a branch per module/feature and open a Pull Request to merge into `main`:

```bash
git checkout -b module-2-feature-name
# ... work ...
git add modules/module-2-task-workload-management/...
git commit -m "feat(module-2): description"
git push -u origin module-2-feature-name
```

Then open the PR on GitHub so the rest of the team can review before merging into `main`.

## How to add to your module

1. Your folder is already set up and linked from the hub and the topnav:
   - Module 2: `modules/module-2-task-workload-management/`
   - Module 3: `modules/module-3-pto-board/`
   - Module 4: `modules/module-4-cross-team-alignment-crm/`
2. Copy `modules/module-1-requirements-enhancements/` as a structural reference
   (`index.html`, `app.js`, `data.js`, `style.css`, `summary.js`).
3. Your module must:
   - Include `../../shared/styles.css` to keep a consistent look & feel.
   - Mount the shared topnav (`shared/topnav.js`) so navigation between modules keeps working.
   - Live in a single folder under `modules/`.
4. Update your `summary.js` so the Hub overview (`index.html`) shows real data instead of the
   "Not implemented yet" placeholder. Contract — export a `getSummary()` function returning:

   ```js
   {
     status: 'active',              // 'active' once you have real data, 'pending' until then
     stats: [{ label, value }],     // short numeric highlights, e.g. counts per stage/status
     highlights: [ 'short string' ] // 1-3 bullet points with the most relevant info right now
   }
   ```

   See `modules/module-1-requirements-enhancements/summary.js` for a working example. The hub
   (`shared/hub-summary.js`) imports this file dynamically — no other wiring needed.
5. Update the module's status in the table in `README.md` once it's implemented.
