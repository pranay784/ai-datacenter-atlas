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
