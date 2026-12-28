# Task: full New Jersey data-center register + map

Goal: move from the 10 curated NJ projects to a **complete list of data centers in New Jersey**, each with a location, and show the whole set on a map inside the atlas.

## Tasks

1. ✅ **Collect the source lists** — dcmap.us NJ register (110 facilities, retrieved 27 Dec 2026)
   used as the spine, cross-checked against ElectricChoice (128 facilities/16 counties, Oct 2026),
   USDataMap (35) and the NJ dossier's own county table. Sources differ in scope; dcmap is the
   only one publishing coordinates per facility.
2. ✅ **Normalise into one register** — name, company, municipality, county (reverse-geocoded),
   capacity where disclosed (59 of 110), status, type, source, confidence, `additive` flag so
   campus/building double-counts are excluded from GW totals.
3. ✅ **Geocode** — published site coordinates from dcmap.us; municipality/county derived by
   reverse geocoding those points. `locPrecision: "site"`, `confidence: "reported"`.
4. ✅ **Build `njfacilities.js`** — 110 facilities as `window.NJ_FACILITIES`, no runtime deps.
5. ✅ **Draw the map** — "NJ · all facilities" layer on the Site map: 110 status-coloured pins
   sized by MW on the zoomed NJ outline, hover/focus readout, click-to-detail panel, 110-row
   table with Maps links. _(County clustering and county/operator filters not built — pins are
   dense enough in Secaucus/Piscataway that the table is the practical filter.)_
6. ✅ **Wire it into the atlas** — third layer on the Site map view, context-aware CSV export
   (`ai-datacenter-new-jersey-all-facilities.csv`), per-county counts in the table meta
   (17 counties; Middlesex 24, Hudson 19, Somerset 12 lead).
7. ✅ **Verify** — 109/110 pins inside the NJ outline (Atlantic City, Continent 8, sits on the
   barrier island the simplified state path omits); 110 pins = 110 rows = 110 Maps links;
   counts by status: 85 operational, 4 under construction, 8 planned, 3 paused, 10 inactive;
   additive reported capacity 1.61 GW. No console errors beyond the pre-existing favicon 404,
   no page overflow, all 8 views render.

## Acceptance

- The map shows the full register, not just the 10 dossier projects.
- Every row says how precise its location is.
- Counts shown in the UI are computed from the data, and reconcile with the cited source total
  (or the discrepancy is stated).

---

# Part 2 — Complete the research (from GAP_AUDIT.md, in order)

## Tasks

1. ✅ **NJ-10 trade packages & equipment OEMs (§6 deepening)** — NJ_TRADES for all 10 (NEP JV/turnkey, Bloom/E-Finity/Bala at Vineland; DPR/Highland at Digital Realty; Etzel/Holder/Redpoint/TBL at Iron Mountain). Values undisclosed where searched-not-found. — mine contractor/OEM
   self-publications (DPR, Etzel, Holder, TBL, Northeast Precast, E-Finity, Highland, Vertiv/
   Schneider-type vendors where named): one row per known package — trade, firm, $, date.
2. ✅ **33-campus originator + legal structured fields (§§1/5)** — origin/legal fields added to all 33 records; legal populated only where evidenced (QTS Richmond FAST-41); rendered in campus drawer as Origin (§1)/Legal (§5). Empty legal = undisclosed in current research, stated in UI. — extend the campus schema
   (`origin`, `legal` arrays), backfill only from what's already evidenced in each record,
   and render in the campus drawer. Anything not evidenced stays "undisclosed".
3. ✅ **NJ-110 tagging (§§2/13-lite)** — tier (hyperscale/wholesale/colo/…: 4 hyperscale, 18 wholesale, 38+32 colo…) + srcTier on all 110; shown in detail panel + CSV export. — add `tier` (hyperscale/colo/enterprise by MW+type) and
   `srcTier` (primary register vs secondary) to every facility; expose in table/CSV.
4. ✅ **Actor registry (§13)** — 35 actors consolidated (role, facilities, disclosed $) as a table in the NJ view. — consolidate every organisation named across NJ research
   (roles, facilities, disclosed $ totals) into a registry table in the NJ view.
5. ✅ **Post-opening verification (§3/§6 promised-vs-delivered)** — NJ_VERIFY per project rendered in the origin block (Kenilworth pending/conflicting; Vineland partially delivered + consent-order test; T-Mobile excluded as not a DC). — for operating sites,
   compare promised jobs/MW/incentive conditions against delivered evidence (hiring,
   filings); record conflicts side-by-side.
6. ✅ **Verify & publish** — browser-verified: 10 trade blocks, 35 actor rows, drawer Origin/Legal, NJ-110 tier detail, 110 pins, no overflow; pushed to GitHub. — browser-check every new block, counts computed from data,
   sync the clean publish folder, commit and push after each completed task.

---

# Part 3 — Close the final high-level gaps (complete)

> All five tasks are complete and pushed (`12159a7`). NJ-110 now has zero register-only rows: 25 deep-researched + 85 public-record noted. Remaining gaps are recorded in `GAP_AUDIT.md` (commissioning agents, per-field legal/maintenance for non-dossier NJ rows, trade-package $ splits, deeper 33-campus lifecycle).

## Tasks

1. [x] **Legal/permit records for the last 11 campuses** — research and write a legal/permitting/incentive record from primary or public sources for: Quincy, Stargate Abilene, Hamina, Equinix Ashburn, Digital Realty Ashburn, CyrusOne DFW, Stargate UAE, Humain Riyadh, Reliance Jamnagar, Alibaba Zhangbei, Huawei Gui'an. Each record must state permit/incentive facts and explicitly say "no facility lawsuit found" only where searches returned none.
2. [x] **Validate campus data** — `node --check data.js` and count `legal` populated (target 33/33).
3. [x] **Extend NJ-110 register-only rows (batch 1: 25 rows; batch 2: final 50 rows)** — batch 1 (25 operator-noted) pushed in `bc91dff`; batch 2 upgraded the last 50 rows to `public-record noted (operator/filings/news, Dec 2026)` with `opsNote` from operator pages, SEC/bankruptcy filings, NJ BPU orders, court dockets and local news. Coverage now 25 deep-researched + 85 public-record noted (35 operator-noted + 50 public-record noted) + 0 register-only; 85/110 rows carry `opsNote`. Conflicts and unverified register figures (PSE&G Bridgewater, Verizon Wall, Prism 65 MW, Matrix 20 MW, Metrobloks 100 MW, Stalwart 150 MW, LeFrak 1 vs 18 MW, BNY Mellon 8 vs 40 MW) are stated in the notes, not averaged.
4. [x] **Update docs and UI** — `GAP_AUDIT.md` and `TASKS.md` counts/status updated, cache bumped to `?v=18`; new notes render via the existing `Operator notes`/`Research status` rows and the NJ-110 CSV export.
5. [x] **Verify and publish** — browser-verified at `?v=18`: NJ 110 rows, deep 25, operator-noted 35 (10 + 25), public-record noted 50, register-only 0, `opsNote` 85; detail panes for 14 sampled rows (incl. Steel Orca, PSE&G, Whitelabel, Planet, LeFrak, Hexa, Credit Suisse Plainsboro, Verizon Wall, Tellurian, Jersey-Sandford, Tishman, Credit Suisse Clifton, Barclays Piscataway, Nasdaq) show Operator notes + Research status; additive meta `110 facilities · 17 counties · 1.61 GW reported (additive)`; no overflow, only pre-existing favicon 404. Pushed to GitHub `pranay784/ai-datacenter-atlas` as `12159a7` after `bc91dff`.
