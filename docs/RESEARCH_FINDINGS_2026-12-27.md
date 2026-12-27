# Research Findings — 2026-12-27 complete-research pass

Audited HEAD `722063f`; integration HEAD `5a4fc2e`. Every fact below carries
source URL + date + confidence in its slice. Conflicts side-by-side, never
averaged. Undisclosed is a finding. Counts: NJ-10 86 new facts / 41
undisclosed / 14 conflicts; 33-campus originator 33/33, legal 24/33,
anchor 17/33, GC/design 19/33, lenders 10/33, Cx 1 reported; NJ-110
145 fills / 84 rows touched. Slice A is the measured audit.

---

## §A Repo/data audit (slice A)

# Slice A — Repo/data audit: ai-datacenter-atlas

**Audited HEAD:** `722063f952b6b1f52c7b51d88f6c401bc8e927fd` ("Backfill: anchor/legal/cx fields for 33 campuses…", 2026-12-27 16:21 EST). Tree clean at audit start; `main` = `origin/main` at that commit. Local Ciel was actively pushing (8 commits 16:04–16:21), so re-check HEAD before acting on any number here. No app/data files edited, nothing pushed. Only repo write: `docs/coverage.json` (copy of the machine-readable audit output), as authorized.

**Method:** parsed, not eyeballed. `/tmp/atlas-audit.py` loads `data.js`, `states.js`, `nj.js`, `njresearch.js`, `njfacilities.js` in Node (stub `window`), dumps JSON, and counts in Python. Three states kept apart everywhere: **substantive** / **explicit undisclosed-or-N/A** / **empty-or-missing**. Undisclosed is never treated as zero — and §6 flags the places the data itself breaks that rule. Rerun: `python3 /tmp/atlas-audit.py [repo] [out.json]` (defaults: the clone, `/tmp/atlas-coverage.json`). Full per-field counts, vocabularies, duplicate lists and mention scans are in the coverage JSON; this report carries the tables that matter.

Datasets at HEAD: `DC.campuses` 33 (+ aux phases/ramp/costSplit/roles/supplyChain), `NJ.projects` 10 + research layers (`NJ_RESEARCH`, `NJ_MAINTENANCE`, `NJ_ORIGIN`, `NJ_TRADES`, `NJ_VERIFY`, `NJ_ACTORS` 35), `NJ_FACILITIES.facilities` 110, `STATES.list` 51.

---

## 1. Lifecycle coverage (measured, substantive records)

Basis per cell is in `coverage.json → lifecycle_coverage`. "Substantive" = a real record, not a stub, label, or undisclosed statement.

| Lifecycle section | 33 campuses | NJ-10 | NJ-110 |
|---|---|---|---|
| Originator / sponsor | **0/33** (origin field 33/33 but 33/33 templated stub "<operator> project — see land record below") | **8/10** chain (+1 not-a-DC record T-Mobile, +1 undisclosed CoreWeave Edison) | 0/110 |
| Land chain | 33/33 free-text (no parcel/price/date structure) | 8/10 dossier text (CyrusOne, Edison "Not disclosed") + transfers/contracts rows | 0/110 |
| Money / lenders | 33/33 headline `inv` ($239.2B sum); lender/debt structured **0** (1 free-text loan mention: Stargate Abilene anchor) | contracts 18 rows, 10 $-priced in only **4/10** projects, 8 undisclosed-amount; dossier cost priced 2/10 | 0/110 |
| Design team | **0/33** (no field; 0 architect/engineer mentions in any text field) | **3/10 named** (Vineland NEP/E-Finity/Bala; Digital Highland; Iron Mountain Etzel/Holder/TBL); 7/10 not-named/NA/undisclosed-led | 0/110 |
| Permits / legal | **7/33** populated (hyperion, clonee, rainier, colossus-1, colossus-2, dalles, qts-richmond); 26 empty — not explicit undisclosed | 10/10 have legal rows (14 rows; 7 "none found"-led) + 4 statewideLegal | 25/110 `legalNote` present, of which 11 substantive / 14 none-found-led |
| GC / trades / OEMs | named-specific GC **3/33**, self/in-house 5, **portfolio-assignment (modeled) 16**, undisclosed/not-consolidated 9; `verified` includes gc only 10/33; mep/compute text 33/33, no trade rows, no $ | trades 22 rows (6 $-priced in 4/10 projects, 15 undisclosed-amount, 6 firm-undisclosed-led); dossier GC named 1/10 + 1 unconfirmed (Gray/QTS), 8 "Not publicly disclosed" | 25/110 `builder` note present (7 distinct texts, see §5) |
| Commissioning | **0/33 named** (`cx` 33/33, all identical undisclosed sentence) | **0/10 named** (text 10/10, all undisclosed/NA) | 0/110 |
| Tenants / anchor | 33/33 `anchor` present; 8/33 long-form (>80 chars), 25 are customer labels mirroring `customers` | 9/10 tenants text (Edison undisclosed); 1 priced anchor contract (Microsoft–Nebius Vineland) | 25/110 `tenantNote` (7 distinct) |
| Ops / maintenance | **0/33** (no field, 0 mentions) | 10/10 model documented (incl. T-Mobile NA, Edison unconfirmed); vendor names/values undisclosed inside the text; maint lines 11 rows | 25/110 `maintNote` (7 distinct) |
| Power / water / interconnection | power+cooling text 33/33; queue/tariff/contract-demand structured 0 (12 free-text interconnection mentions, 7 water mentions) | power text 10/10; queue/tariff structured 0 | MW known **59/110**, null 51; no utility/water/queue fields |
| Ownership transfers | **0/33** (4 free-text acquisition mentions) | 9/10 (Edison none found) | 0/110 |
| Expansion / decommissioning | phases numeric 33/33 (all ≥2), status Expanding 3; decommissioning **0** (0 mentions) | 0 structured; status/verify text only | status signal only: 85 Operational, 4 Under construction, 8 Planned, 3 Paused, 10 Inactive; no decon record |
| Workforce | peak/total crew numeric 33/33 but round-100 modeled values, no source/confidence; permanent jobs structured 0 (1 jobs mention in text) | workforce text 10/10, 6 substantive / 4 undisclosed-led | 0/110 |
| Community | **0/33** field (4 community/hearing mentions, inside legal text) | 0 per-project field; `NJ.opposition` 3 rows + CBA inside contracts/legal text | 0/110 |

States-51 is an aggregate layer, not a facility lifecycle: all 18 fields present 51/51 (facilities Σ3,515; TWh Σ152.6; projects Σ4,534; derived MW Σ26,766). No per-row confidence, date, or source; cuts live in the header comment only.

**Free-text mention scan, 33 campuses** (mention ≠ record): incentives/tax 19, interconnection 12, expansion/phase 8, water 7, OEM equipment 7, litigation 6, community/hearing 4, ownership transfer 4, equity/JV 3, permit 3, lender/loan 1, workforce/jobs 1, design/architect 0, maintenance contract 0, decommissioning 0.

## 2. Confidence / source / date completeness

| Dataset | Confidence | Source | Date |
|---|---|---|---|
| 33 campuses | `verified[]` layer list only. Layer counts: power 33, land 32, gc 10, cooling 5, compute 5, mep 1, walls 1. Never listed: origin, legal, anchor, cx, foundation, customers, notes. No per-record or per-field confidence; modeled values (portfolio GC, peak/total, round MW) carry no flag in the record itself | 48 sources total, 1–4/campus, `{label,url}`, all with URL; per-record, not per-field | `start`/`online` years only; no asOf per record |
| NJ-10 dossier | per-project: verified 3, reported 7 | 14 dossier sources `{name,url}` | `meta.cut` "November 2026" — stale vs Dec research |
| NJ research layers | per-row `conf` on contracts (verified 4 / reported 14), legal (2/12), trades (4/18), actors (22/13); **no `modeled` value used anywhere** despite the three-tier definition | per-project `[label,url]` arrays; no source on individual contract/legal/trade rows | `asOf` "27 Dec 2026" dataset-level; row dates only inside prose |
| NJ-110 | `confidence: "reported"` on 110/110 — uniform, so it discriminates nothing; `locPrecision: "site"` 110/110 likewise | `source: "dcmap.us"` 110/110, `srcTier: "primary-register (dcmap.us)"` 110/110 (single value — the primary/secondary distinction TASKS describes does not exist in the data); `srcResearch` on the 25 deep rows | `asOf` "2026-12-27" dataset-level |
| States-51 | none per row (`tier` 1–4 is market tier) | 8 global `STATE_SOURCES` | header comment only |

RESEARCH_BRIEF §14 requires `value + date + source + confidence` **per field**. No dataset meets it; NJ research rows come closest (value+conf, source/date at project level). README's "Every layer carries a confidence/precision label" is therefore overstated for states and campuses.

## 3. Stale / wrong claims in the docs vs HEAD

Commits `c1f877c` (tasks 1–6) and `722063f` (anchor/legal/cx + 25 deep rows) landed after GAP_AUDIT's main table; its appended "Update" section is mostly accurate, the table above it is not revised.

**README.md**
- Counts correct: 33 / 51 / 10 / 110. File list stale: omits `njresearch.js`, `GAP_AUDIT.md`, `RESEARCH_BRIEF.md`.
- "Every layer carries a confidence/precision label" — false for states-51 and (per-field) campuses. See §2.

**GAP_AUDIT.md**
- Main table, 33 campuses: "Named GC 29/33" overstates — named-specific 3, self 5, portfolio-modeled 16, undisclosed 9; verified-gc 10. "Originator 0/33 structured / Legal 0/33" stale as field claims (origin stub 33/33, legal 7/33), still true in substance for originator. Design/maintenance 0/33 still true.
- Main table, NJ-10: GC 2/10, cost 2/10, design 3/10, maintenance 10/10, legal 10/10 all check out. "Research adds priced lines for 6/10" — measured **4/10** projects have a $-priced contract row (10 priced rows). "Originator 10/10" — 8 chains + 1 NA + 1 undisclosed. "Land 6/10 detailed" — 8/10 substantive text; "detailed" undefined.
- Main table, NJ-110 row is wholly stale: builder/legal/maintenance/tenant now 25/110 each (was 0). MW 59/110 still correct. Origin/design still 0.
- Key gaps #5 (commissioning 0 named), #13 (transfers missing 33/110), #14 (decon none) still true. #2 (anchor contracts missing elsewhere) partially stale: anchor field 33/33, but only 8 long-form and contract terms essentially only Stargate Abilene/Rainier/Vineland.
- Update section: anchor 33/33 ✓, cx 33/33 undisclosed ✓, legal 7/33 with correct list ✓, NJ-110 25 rows ✓. "Researched contracts for Rainier/Stargate/Hyperion/Colossus" — Colossus anchor is a short owner-operated label with no contract; frontier/saline/coreweave-denton anchors are equally long-form. "Remaining: legal/trades for the other 26" ✓ for legal; campuses have no trades structure at all.

**TASKS.md**
- Part 1: capacity 59/110 ✓; county counts 17 counties, Middlesex 24 / Hudson 19 / Somerset 12 ✓; status counts 85/4/8/3/10 ✓; additive capacity 1.61 GW ✓ (measured 1,605.89 MW known-additive). Map/pin/CSV/browser claims are UI claims — not verified in this data slice.
- Part 2.1 trades all 10 ✓ (22 rows; $ only 6). 2.2 origin/legal fields on all 33 ✓ as fields; origin is a stub, legal 7/33. 2.3 tier/srcTier on all 110 ✓, tier counts match (hyperscale 4, wholesale 18, colo 38 + colocation 32) — but that split is itself a vocabulary bug (§4), and srcTier has one value. 2.4 actors 35 ✓. 2.5 verify 10/10 ✓. 2.6 "pushed to GitHub" consistent with `main`=`origin/main` at HEAD; browser verification not auditable from data.

**RESEARCH_BRIEF.md**
- Status table: §13 actor registry "To build" — **stale, 35 actors exist**. §1 "missing for 33 + 110" — substance still missing; 33 now has stub field, 110 has builder notes (not originator). §8 anchor figure printed as ".4B" (the $17.4B lost its head). §11 "Done for NJ-10" — 9/10, Edison none-found. §7 commissioning 0 ✓. §9 maintenance model 10/10, vendors undisclosed ✓.
- "Next collection sprint" order is stale: §9/§1/§4/§6/§11/§13 are all at least partially done for NJ-10; the real frontier is 33-campus origin/design/maintenance/transfers and NJ-110 depth.
- §14 evidence standard unmet everywhere (§2). Brief title/§12 "deconmissioning" typo in commit message only, not the file.

## 4. Schema inconsistencies

- **IDs:** campuses slug `id` ✓; NJ-110 numeric dcmap `id` ✓ (unique 110/110); states 2-letter `code` ✓; **NJ-10 has no id** — display-name string is the join key across 5 research layers (alignment currently perfect 10/10, but a rename silently orphans layers); actors have no id and are **positional arrays** `[name, role, facilities, amount, conf]`; no cross-dataset foreign keys except `deepProject` name-string on 25 NJ-110 rows; no parent/campus id on NJ-110 building rows.
- **Types for the same concept:** MW is numeric (campuses, NJ-110) but free-text string in NJ-10 (`"40 MW planned load · 250 MW campus reported"`, `"~145 MW across 4 sites"`); money is numeric $bn `inv` (campuses) vs prose strings everywhere in NJ (`cost`, contract/trade/actor `amount`); dates are years (campuses), dataset strings in three formats ("November 2026", "27 Dec 2026", "2026-12-27"), or buried in prose.
- **Vocabulary collisions:** `tier` means market tier 1–4 (states), facility class (NJ-110), and confidence (NJ counts table). NJ-110 `tier` splits one class into `colo` 38 + `colocation` 32; tier hyperscale 4 vs type hyperscale 2; tier wholesale 18 drawn mostly from type colocation (16). Status vocab differs per dataset (campuses Operational/Expanding/…; NJ-10 Operating/Operating with expansion/First power block operational; NJ-110 Operational/Inactive/Paused/…), with `rawStatus` kept only on NJ-110. `locPrecision` site/metro/county/municipality on campuses, site/municipality/metro on NJ-10, site-only on NJ-110. Campus `state` mixes USPS codes with "Meath", "Kymenlaakso", "South Karelia", "Abu Dhabi", "Riyadh", "Gujarat", "Hebei", "Guizhou" — no join to states-51 possible without a mapping.
- **Source shapes:** `{label,url}` (campuses) vs `[label,url]` (NJ research) vs `{name,url}` (NJ dossier, states) vs bare string + srcTier (NJ-110).
- **Free-text vs structured:** nearly every lifecycle fact in NJ-10 and campuses is prose; amounts, dates, parties and terms cannot be summed, sorted or joined. 21 NJ-110 names embed MW in the name string ("CoreSite — Secaucus (27.5 MW)") duplicating the `mw` field. `matchKm` is populated on 1/110 rows (T-Mobile/Cologix 0.35) despite proximity matching being part of the deep-row method.

## 5. Duplicate / double-count risks

- **NJ-110 additive flag:** 91 additive / 19 non-additive; known-MW sums: all 1,637.29, additive 1,605.89, non-additive 31.40. The flag correctly handles building splits (CoreSite Secaucus 27.5 additive + 12.5/15 non-additive at identical coords; CoreWeave Kenilworth pair; Nebius/DataOne Vineland pair). **But additive-known MW includes Inactive 17.2 + Paused 170 + Planned 305 + Under-construction 70** — only 1,043.69 MW is Operational. The UI total ("GW reported (additive)") does not split by status, so 1.61 GW reads as estate capacity when 35% of it is not operating. 51 rows have null MW (37 of them Operational), so any MW total is a floor, not a total.
- **Probable duplicate rows:** "Digital Realty — Totowa (2.4 MW)" appears twice (ids 2672/2673, ~50 m apart, **both additive** — 2.4 MW double-counted if one site); "Continent 8 Technologies — Atlantic City" twice (mw null, both additive, ~2.2 km apart); "Digital Realty — Piscataway Township" twice (one additive, one not — handled). 10 exact-coordinate groups; 75 pairs within 0.5 km (24 same-company) — mostly legit dense clusters (Secaucus/Piscataway), but with no parent-campus id, campus-vs-building cannot be audited from the data. Company+city repeats: Digital Realty Piscataway ×4, Equinix Secaucus ×5, CoreSite Secaucus ×3, etc.
- **Deep-row coverage inflation:** the 25 deep NJ-110 rows carry only **7 distinct texts per note field** — the project-level note copied to every matched row (Digital Realty ×9 rows, Equinix ×8). Facility-level research is 7 projects, not 25 facilities; Centersquare, T-Mobile and CoreWeave Edison have zero deep rows. One deep row is arguably misattributed by construction: Equinix Newark carries the "Equinix Secaucus campus" notes.
- **Cross-dataset overlap:** NJ-10 MW strings are portfolio aggregates (Equinix "126 MW across 10 NJ sites", Digital "45 MW across 13 sites", QTS "~145 MW across 4 sites", Centersquare/T-Mobile "portfolio") that overlap the same sites in NJ-110 and the states-51 NJ flagships — summing across layers double-counts. NJ counts coexist unreconciled: 128 (ElectricChoice / counties table Σ128, MW Σ1,311 known with 8 counties null) vs 110 (dcmap) vs 35 vs 28 — the counts table states bases, good, but headline "1.31 GW disclosed" vs NJ-110 additive 1.61 GW vs derived 390 MW will confuse without basis labels at point of use. Campuses Σ27,549 MW announced (US 25 campuses Σ23,734) vs states derived Σ26,766 MW — app.js correctly warns these are not additive.
- **Actor $ cannot be summed:** the same dollars appear on multiple actor rows (Onyx and MIG each carry the $187.5M co-purchase; CoreWeave's row bundles $1.8B project + $322M purchase + $250M credit + $555M financing). 21/35 actor rows have a $ figure, 9 undisclosed, 5 neither.
- **Campus numerics are modeled-looking:** MW divisible by 1000 on 13/33, by 100 on 25/33; peak crew divisible by 100 on 33/33; total workers by 500 on 33/33; acres by 100 on 26/33. Summed in the UI ("Peak construction crew", capacity GW) without a modeled flag in the record.

## 6. Undisclosed ≠ zero — where the data breaks its own rule

- `gpuNum: 0` on **28/33** campuses while `gpuCount` text says undisclosed/planned — zero used as missing; UI sums it as "Documented accelerators 1.42M" (labelled partial, to its credit).
- Campus `legal: ""` on 26/33 — empty, indistinguishable from not-researched; contrast `cx`, which records undisclosed explicitly 33/33. Same pattern: NJ-110 deep fields are `null` on 85/110 (absent vs searched-not-found indistinguishable), `mw: null` 51/110 is correct null usage.
- NJ-10 dossier `cost: "Undisclosed"` 8/10 and `gc: "Not publicly disclosed"` 8/10 — good explicit practice; research/trade/actor amounts likewise record "Undisclosed" (contracts 8/18, trades 15/22, actors 9/35).
- One NJ-110 row has company "Unknown operator" with `locPrecision: "site"`, `confidence: "reported"` — precision/confidence labels assert more than the record knows. All-110 `site` precision similarly overclaims for duplicate/co-located rows.

## 7. What is solid

Counts reconcile internally (33/10/110/51; NJ-110 status, county and additive-MW claims in TASKS all reproduce exactly). NJ-10 layer joins are complete. Conflicts are kept side-by-side in prose (Kenilworth jobs/MW/cost, CyrusOne NYM2, Centersquare EWR3, T-Mobile) rather than averaged. The additive flag, where applied, does its job. NJ-10 origin/legal/maintenance/transfers text is genuinely researched for 8–9 of 10, with undisclosed recorded as a finding.

## 8. Priority fixes (data only, no new research)

1. Replace campus `origin` stubs with real originator records or explicit undisclosed; make `legal` empty → explicit undisclosed on the 26.
2. `gpuNum` 0 → null on the 28; flag modeled numerics (peak/total/portfolio-GC) in-record.
3. NJ-110: merge/flag the Totowa pair, unify `colo`/`colocation`, split additive GW by status in UI, add parent-campus id, record deep-note provenance as project-level (7) not facility-level (25).
4. Give NJ-10 and actors stable ids; type MW/money/date fields or add numeric shadow fields.
5. Revise GAP_AUDIT main table + RESEARCH_BRIEF §13/next-sprint + README file list/confidence claim to match HEAD.
6. Per-field source+date+confidence on at least the NJ research rows, per the brief's own §14.

## Appendix — rerun

```
python3 /tmp/atlas-audit.py                      # defaults: clone -> /tmp/atlas-coverage.json
python3 /tmp/atlas-audit.py <repo> <out.json>    # explicit paths
```

Requires Node (to evaluate the JS datasets) + Python 3 stdlib only. Output JSON: `head`, per-dataset field stats (present/substantive/undisclosed/empty/null, types, numeric ranges, distinct values), lifecycle coverage with basis notes, vocabularies, duplicate/near-duplicate lists, free-text mention scans, enrichments. A copy is at `docs/coverage.json` in the repo (the only file this audit added).


---

## §C NJ-10 deep gaps (slice C)

# Slice C — NJ-10 deep gaps research

Repo checked: `~/workspace/projects/ai-datacenter-atlas` HEAD `722063f`; prior `c1f877c`.
Files read first: `nj.js`, `njresearch.js`, `GAP_AUDIT.md`, `RESEARCH_BRIEF.md`.
No repo files edited, nothing pushed. Public sources only. Cut / search date: 2026-12-27.
Confidence: **verified** = primary/company/SEC/court/borough record; **reported** = credible
secondary/trade/tracker reporting of a primary fact; **modeled** = arithmetic/derivation from
disclosed inputs (labelled, never presented as a disclosed price).
Conflicts are shown side-by-side, never averaged.

## 0. What c1f877c / 722063f already filled (verified before researching)

Already in repo, therefore **not** counted as newly found below:

- NJ-10 originator/design/tenants/transfers (`NJ_ORIGIN`), maintenance model (`NJ_MAINTENANCE`),
  first trade layer (`NJ_TRADES`: NEST substation ~$150M; Vineland NEP/E-Finity/Bloom/Bala;
  QTS DuPont Fabros; Iron Mountain Etzel $28M / TBL $25M / Redpoint $1,353,238 under Holder;
  Equinix GDC/Hartz; Digital Realty DPR 10 projects + Highland + Americon/HITT; Centersquare/CyrusOne
  undisclosed), 35-actor registry (`NJ_ACTORS`), promised-vs-delivered first pass (`NJ_VERIFY`).
- Anchor contract headline only: Microsoft–Nebius $17.4B/5yr to $19.4B (Vineland).
- Lender headlines only: CoreWeave $555M financing (no lender/terms), QTS cash+revolver 2016,
  CyrusOne forward equity + credit facility 2017.
- Legal: Vineland NJDEP/Brown/Hernandez/Earthjustice notice headlines; Kenilworth no-suit +
  Ostergaard review; others "none found". **No counsel systematised.**
- Commissioning agent: **0/10 named** in repo. Interconnection queue position / tariff /
  contract demand: **0/10** in repo. OEMs: Bloom + Systecon scope item only.
- 722063f touched 33 campuses + NJ-110, not NJ-10 deep fields — NJ-10 gaps above remained open.

NJ-10 = CoreWeave NEST 11 (Kenilworth), DataOne Vineland (Nebius), QTS Piscataway,
Iron Mountain NJE-1 (Edison), Equinix Secaucus, Digital Realty NJ portfolio,
Centersquare EWR3-A, CyrusOne NYM1 (+NYM2), T-Mobile Parsippany, CoreWeave Edison.

## 1. CoreWeave NEST 11 — Kenilworth

### Trade packages + OEMs
- NEW: >70% of project contracts to New Jersey companies; trades named generically
  (electricians, pipefitters, carpenters, sheet-metal, equipment operators), no firms/values.
  CoreWeave blog, accessed 2026-12-27, reported (company claim).
  https://www.coreweave.com/blog/coreweave-ai-data-center-commitments
- NEW: Borough independent-review team = Arlington Analytics (coordinator, ≤$35k from CoreWeave
  escrow, 2026-10-07) + acoustic/air-quality/design consultants (2026-10-21); final reports by
  CP Engineers, Ostergaard Acoustical Associates, CHA Consulting (borough redevelopment page,
  Dec 2026). This is review/peer scope, **not** GC or commissioning agent. reported/verified.
  https://americanbuildout.com/coreweave-nest-11-kenilworth/
  https://www.kenilworthborough.com/383/Redevelopment#docaccess-95b8cfa060e243f705287ed1052f7634
- UNDISCLOSED: GC, electrical/mechanical/civil trade firms and values, generator/chiller/UPS OEMs
  (31 diesel standby generators + 29 chillers are counted, OEMs unnamed). Looked: CoreWeave
  project/blog pages, borough planning minutes summaries (App. 25-003, 2025-05-15; substation
  App. 25-004, 2025-04-24), tracker buildout records. https://blackstartsupply.com/data-centers/nj-kenilworth-coreweave-nest-11/

### Commissioning
- UNDISCLOSED: no commissioning agent named. Looked as above + commissioning-agent search
  (see §11). Energisation/operations Jan 2027 remains a schedule claim, not a Cx record.

### Lenders / debt terms
- NEW: $555M delayed-draw construction term loan; GLAS USA LLC as administrative/collateral
  agent (agent/trustee, not necessarily economic lender); borrower CW Nest Property Owner LLC;
  Union County mortgage Inst# 85039, Book 15718 Page 2328, dated 2025-11-03, recorded 2025-11-10;
  pricing SOFR+3.75%, maturity Nov 2028. CCIR debt tracker, ledger updated 2026-11-30, reported
  (mortgage-record based; rate not in a company release). https://ccir.io/credit/data-centers
- NEW: Ares holding $83M = 14.9% of the issue, filing as of 2026-09-30; other lenders unnamed.
  everydatacenter summary of fund filings, accessed 2026-12-27, reported.
  https://everydatacenter.com/coreweave-kenilworth-nest.html
- CONFLICT side-by-side: CPE/Yardi (2025-12-04) phrasing "$555M loan from GLAS USA" vs
  agent-only reading above — GLAS is typically agent/trustee, economic lenders largely undisclosed.
  https://www.atlaspeakresearch.com/datacenters/campus/coreweave-nest-campus-kenilworth
- NEW: JV partner is Blue Owl per CoreWeave executives (filings leave partner unnamed);
  CoreWeave stake 15% at formation Jun 2025 ($57M net assets) → 35% Jun 2026 → 43% at
  2026-09-30; up to $95M guarantee, $48M lease prepayment (Q3 2026 reading; $37M in Q2 reading —
  show both, dated), up to $120M construction-funding exposure if third-party financing fails
  ($160M in Q2 reading — show both, dated). Compute Monitor synthesis of SEC filings,
  updated 2026-12-22, reported. https://compute-monitor.com/deals/cw-blueowl-kenilworth
  https://www.fjordjournal.com/projects/coreweave-kenilworth-nest11/

### Counsel
- NEW (town): Borough Attorney Mark Semeraro; redevelopment attorney Brian Nelson (PILOT
  negotiation: developer first offer $3.50/sq ft rejected, settled $10.75/sq ft); financial
  consultant Michael Hanley. Central Jerseyan, Dec 2026 council meetings, reported.
  https://centraljerseyan.com/kenilworth-approves-coreweave-tax-deal-more-data-centers-expected/
  https://centraljerseyan.com/kenilworth-coreweave-data-center-pilot-vote/
- UNDISCLOSED: CoreWeave/developer land-use counsel, plaintiff counsel (no suit found — repo
  position stands). Looked: borough minutes/coverage, planning-board summaries.

### Anchor tenant contract
- NEW: CoreWeave is tenant of its own JV: 15-year lease from construction completion, rent =
  undisclosed % of construction costs — therefore **$/kW is undisclosed, not derivable**.
  SEC-filing synthesis, 2026, reported. https://compute-monitor.com/deals/cw-blueowl-kenilworth
- NEW: 15-year zero-emission power supply arrangement with Constellation per borough engineers
  (Dec 2026 slides/review; ~34 MW from Salem from Oct 2029 in one reading; price/start undisclosed;
  CoreWeave fact sheet names no supplier). reported, terms undisclosed.
  https://compute-monitor.com/deals/pw-cw-constellation

### Interconnection / tariff / contract demand
- NEW: Planned load 40 MW (NEST 11) vs campus up to 250 MW (company Aug 2025) vs ~175 MW
  tracker headline — conflict kept side-by-side; only 40 MW approved per mayor Nov 2026.
  reported. https://everydatacenter.com/coreweave-kenilworth-nest.html
- UNDISCLOSED: PJM queue position, PSE&G contract demand, $/kW-month tariff. PSE&G operates/
  maintains new substation, underground lines (planning minutes 2025-04-24). No queue record
  found — load interconnection is utility-service, not a PJM generation queue entry (see §11).

### Promised vs delivered (jobs / MW / tax)
- NEW tax: 30-year PILOT/financial agreement approved 2026-12-16 for Building 11
  (CW Grosbeaks Nest Urban Renewal LLC), $10.75/sq ft basis; ~$29M tax-equivalent payments
  expected over first 10 full operating years, 95% retained by Kenilworth / 5% Union County;
  separate ~$26.7M community benefits ($20M schools/community contingent on future phases,
  $5.75M facilities, $906,860 fire apparatus). CoreWeave blog 2026-12-23, verified (company) +
  Central Jerseyan reported. https://coreweave.com/blog/building-a-stronger-kenilworth-together
- Jobs/MW delivered: NOT YET TESTABLE (operations Jan 2027). Promise conflict stands:
  1,500+/143 (company) vs 600/20–25 (borough ordinance) vs ~40 shift employees testified
  2025-05-15. All three shown; none averaged. https://everydatacenter.com/coreweave-kenilworth-nest.html

## 2. DataOne Vineland (Nebius / Microsoft)

### Trade packages + OEMs
- NEW: Kiely Family of Companies — design-build temporary+permanent natural-gas infrastructure,
  ~4,500 LF 12-inch steel pipeline, regulation/distribution/pressure testing, for 100+ MW rental
  fleet + fuel cells + LNG backup. Kiely case study, accessed 2026-12-27, verified (firm).
  https://www.kielybuilds.com/markets/data-centers/
- NEW: Cashman Preload Cryogenics — LNG tank maker. American Trades Index, Dec 2026, reported.
  https://americantradesindex.com/the-index/nebius-vineland-data-center-who-gets-paid
- NEW: Partner roster beyond repo: Riggs Distler, Byers Industrial Services, MMPF Architects
  (plus NEP/E-Finity/Bala/Building Theory already in repo); exact packages unresolved.
  Low Voltage Nation, Aug 2026, reported. https://www.lowvoltagenation.com/posts/dataone-vineland-ai-factory-construction-watch
- NEW OEM: temporary fleet = 62× Caterpillar G3516H reciprocating engines, 1,982 kW each
  (~123 MW nameplate), supplied as rental modules (Distributed Power Solutions / Cat XGC1900-type
  reading in one secondary source — show both; NJDEP notice is authoritative for model/rating).
  NJDEP settlement reporting 2026-12-22, verified/reported.
  https://dataphoenix.info/news/dataone-vineland-generator-settlement
  https://measuredai.substack.com/p/microsoft-new-jersey-ai-data-center
- NEW: Bergen engines were the earlier permanent-power plan (36× ~11.2 MW in one reading;
  32 gas + 6 diesel in planning-hearing reading; air-permit application for >30 Bergen engines
  withdrawn May 2026) — superseded by Bloom. Conflicts side-by-side, reported.
  https://aigridwatch.com/projects/microsoft-nebius-new-jersey
- NEW: Bloom plant = 328 MW installed / ~250 MW guaranteed, 2,080 fuel-cell modules (Phase 2),
  first power block ready Oct 2026 per Bloom earnings call. reported.
  https://www.tikr.com/blog/the-vineland-lawsuit-targets-62-gas-generators-bloom-energys-328-mw-of-fuel-cells-replace-them
- UNDISCLOSED: electrical/mechanical/controls trade values, UPS/chiller OEMs, GC contract value
  (DataOne Construction is in-house multi-trade; NEP is construction lead/JV, not priced).

### Commissioning
- UNDISCLOSED by name. Adverse energisation record stands (generators online Oct 2025–Jun 2026
  without air permits). No Cx agent in planning/NJDEP/court sources searched.

### Lenders / debt terms
- NEW: Bloom power-plant project finance $1.7B: IDF lead developer/owner, Oaktree minority equity
  + $150M junior secured facility ($80M initial + $70M delayed-draw, to IDF 14 FinanceCo LLC),
  Morgan Stanley sole tax-equity investor/placement agent, MUFG Bank senior debt (amount/rate
  undisclosed). Announced 2026-07-16, verified (parties). https://www.bloomenergy.com/blog/building-ai-infrastructure-takes-a-village/
  https://www.reuters.com/business/energy/idf-oaktree-invest-17-billion-bloom-energy-fuel-cells-ai-infrastructure-2026-07-16/
- NEW: Nebius corporate (not site-secured on its face): ~$775M MUFG asset-backed GPU facility
  2026-07-10, Term SOFR+2.50%, matures 2030-10-31, DSCR ≥1.15×; $3.5B Citi 364-day bridge
  Oct 2026, Term SOFR+2.75% stepping to +3.50%, matures 2027-10-16. Secondary synthesis of 6-Ks,
  Dec 2026, reported. https://compute-monitor.com/companies/nebius
- NEW: Nebius loans/prepaid rent collateralised by NJ landlord's data center $1.13B at
  2026-09-30 + $230.6M loaned 2026-10-01 + up to $662.2M more intended (~$2.0B total reading).
  ARYK synthesis of filings, Dec 2026, reported/modeled. https://arykresearch.com/themes/ai-capex/neoclouds
- UNDISCLOSED: DataOne construction-loan lender/terms for the buildings themselves; DataOne
  describes itself as self-funded in one profile — unverified, do not treat as financing record.

### Counsel
- NEW (plaintiff, Hernandez 1:26-cv-15404, filed 2026-12-02): Lieff Cabraser Heimann &
  Bernstein + Weitz & Luxenberg (complaint signature block; Mark Chalos quoted). verified (court filing).
  https://www.courtlistener.com/recap/gov.uscourts.njd.614169/gov.uscourts.njd.614169.1.0.pdf
- NEW (plaintiff/opposition): Sustain SJ represented by Earthjustice (Casandia Bellevue, senior
  associate attorney) — Clean Air Act 60-day notice 2026-10-21 + Superior Court site-plan suit
  CUM-L-000727-26 filed 2026-10-13 vs city/planning board/DataOne. verified/reported.
  https://sustainsj.org/community-advocates-plan-to-sue-data-center-company-over-illegal-air-pollution-in-new-jersey/
  https://signaldata.org/nj/data-centers/cumberland/
- NEW (developer-side, power deal): Vinson & Elkins advised IDF/Oaktree on $1.7B Bloom investment,
  capacity agreement with Nebius, ground lease with DataOne. Firm release 2026-08-06, verified.
  https://www.velaw.com/news/vinson-elkins-advises-industrial-development-funding-and-oaktree-on-1-7-billion-investment-in-ai-infrastructure-build-out/
- UNDISCLOSED: DataOne/Nebius/Microsoft defence counsel in Hernandez/Brown (no defendant response
  on docket as of 2026-12-23), Vineland town/planning-board counsel, Brown-case plaintiff counsel.
  Looked: CourtListener complaint, WHYY/People/Breitbart coverage, Sustain SJ release.
  https://claimmoney.com/lawsuits/dataone-data-center-noise-lawsuit/

### Anchor tenant contracts ($/kW, term, MW)
- NEW detail: Microsoft–Nebius signed 2025-09-08 (6-K), 5-year term through 2031, tranches
  2025–2026 originally, termination right per tranche after grace period, SLA/liquidated damages.
  verified (SEC 6-K). https://assets.nebius.com/assets/86625727-9e66-46c1-af79-c27d57434e3c/25-25580-1_Nebius%20Group%20N.V._6-K.pdf
- NEW reported economics: ~$7.0B upfront (~40%), balance monthly through Oct 2031, take-or-pay,
  9 tranches + 2 added Jan 2026, right of first offer on added capacity, >150,000 GB300 GPUs.
  Secondary (filing-based) synthesis, reported — not in the 6-K excerpt above.
  https://measuredai.substack.com/p/microsoft-new-jersey-ai-data-center
- MODELED $/kW (arithmetic only): $17.4B ÷ 5yr ÷ 300 MW = $11.6M/MW-yr ≈ $967/kW-month;
  ÷ 315 MW committed reading = $11.05M/MW-yr ≈ $921/kW-month. MW basis conflicts
  (300 design / 315 committed / 350 max / 202 tracked / 50 live) — all shown, none chosen.
  https://r40.io/news/neocloud-revenue-per-mw-ranking/
- NEW: Nebius–DataOne colocation: 10-year agreement (Mar 2025 reading; Feb 2025 in tracker),
  $290M upfront payment, 315 MW IT committed reading; total rent / $/kW undisclosed.
  reported. https://measuredai.substack.com/p/microsoft-new-jersey-ai-data-center
  https://www.sierraclub.org/new-jersey/blog/2026/12/nj-doubles-dataone-fine-fines-cannot-become-cost-doing-business
- NEW: Bloom capacity fees up to $2.6B over three 10-year phases (~$260M/yr modeled);
  ≈ $867k/MW-yr on 300 MW modeled — label modeled, phase timing undisclosed. reported+modeled.

### Interconnection / tariff / contract demand
- NEW: Grid is minor: 5 MW from Vineland Municipal Electric Utility for mechanical load
  (one reading) vs ~49 MW permanent Atlantic City Electric supply + construction power
  (DataOne description in another reading) vs ~15% grid (Mar 2026 hearing reading).
  CONFLICT side-by-side, unresolved. reported. https://measuredai.substack.com/p/microsoft-new-jersey-ai-data-center
  https://www.lowvoltagenation.com/posts/dataone-vineland-ai-factory-construction-watch
- UNDISCLOSED: PJM queue position (behind-the-meter plant; no queue entry found), tariff,
  contract demand $/kW-month, South Jersey Gas firm-transport terms.

### Promised vs delivered
- MW: promised 100 MW installed by end-2025 (Nebius) / Microsoft tranches 2025–2026 →
  delivered: >half of Microsoft capacity expected by end-2026, remainder Q2 2027 (Nebius Q3 2026
  letter, delay blamed on DataOne retiring temporary generation early). verified/reported.
  https://www.tradingview.com/news/stocktwits:4eb5e809c094b:0-nebius-stock-downgraded-on-potential-funding-challenge-that-could-impact-2027-plans-baird-slashes-price-target-by-45/
- Jobs: promised ~1,000 construction / ~200 permanent; delivered evidence = >500 workers on site
  (DataOne, Apr 2026 onboarding >400, ~500 total) — construction count is a point-in-time headcount,
  not the promised total; permanent delivered headcount undisclosed. reported (company).
  https://askvineland.dataone.eu/
- Tax: 5-yr PILOT/abatement, Ordinance 2026-3 adopted 2026-01-27; improvement tax 0/20/40/60/80%
  years 1–5, 100% year 6+, land fully taxed; dollar schedule/jobs floor/clawback undisclosed
  (executed text not found). Company Q&A + tracker, reported. https://askvineland.dataone.eu/
  https://everydatacenter.com/nebius-dataone-vineland.html
- Compliance delivered: NJDEP settlement $486k penalty + $1.485M mitigation = $1.971M
  (one outlet prints $2.086M — conflict shown), 16 of 58 generators off by 2027-01-01, all
  removed by 2027-04-16. 2026-12-22, verified/reported. https://njbia.org/vineland-data-center-to-pay-nearly-2m-fine-to-state/

## 3. QTS Piscataway

- Trades/OEMs: NEW — DC1 fitted out second half + generator yard 2021; DC2 two-story expansion
  approved Feb 2022 (~45k sq ft/floor, >50k raised floor), topped out Aug 2022 (QTS page says
  topping-out Oct 2023 in one update — conflict shown), completed 2024. GC still unnamed;
  Gray/Mortenson/HITT are QTS partners elsewhere, **not confirmed for Piscataway** — do not attribute.
  reported. https://baxtel.com/campus/qts-piscataway-1-campus https://q.com/resource-category/construction/?jsf=jet-engine:category-grid&pagenum=2
- Commissioning: UNDISCLOSED (original + expansion). Looked: QTS construction updates, DCD, Baxtel.
- Lenders: NEW detail — 2016 purchase cash + existing revolver (repo headline confirmed primary);
  expected $7.5M annualised recurring revenue / $3.0M adj. EBITDA; <$7M/MW on 18 MW;
  >$250M previously invested by DFT; DFT used proceeds partly to redeem $100M Series B preferred;
  Stifel exclusive financial advisor to DFT. PR Newswire/GlobeNewswire 2016-06-06, verified.
  https://www.prnewswire.com/news-releases/qts-acquires-dupont-fabros-38-acre-new-jersey-data-center-campus-300280302.html
  https://dc.citybuzz.co/article/357958/dupont-fabros-technology-sells-nj1-data-center-facility-for-125m
- Counsel: UNDISCLOSED for 2016 deal + Piscataway site-plan/variance (applicant QTS Investment
  Properties Piscataway LLC). Looked: deal releases, DCD expansion filing coverage.
  https://www.datacenterdynamics.com/en/news/qts-files-for-permission-to-expand-piscataway-data-center-in-new-jersey/
- Anchor tenants: NEW named resellers/tenants historically Choopa, Net2Easy, Green House Data;
  Cloudalize (GPU desktop-as-a-service) moved into Piscataway (colo press, undated in snippet).
  No MW/$/kW/term disclosed for any. reported. https://baxtel.com/campus/qts-piscataway-1-campus
- Interconnection: PSE&G, 65 MW+ critical capacity claimed; generator air permit approved
  2024-06-06, pending air-permit change Oct 2026 (tracker). Queue position/tariff/contract
  demand UNDISCLOSED. https://signaldata.org/nj/data-centers/middlesex/
- Promised vs delivered: 18 MW bought → +8 MW planned (2016) → +15 MW DC2 delivered 2024 →
  65 MW+ claimed. No jobs/tax promise on record; nothing to verify. MW figures are capacity
  claims, not metered load.

## 4. Iron Mountain NJE-1 — Edison

- Trades/OEMs NEW: Etzel scope architect Noel Musical Group Architecture, engineer Arizona
  Pinnacle Engineering (Etzel project sheet). verified (firm). https://cdn.sanity.io/files/42du3r9z/production/08860891ad6e87259fb987f92fa31709d35f00a9.pdf
- OEM NEW: Caterpillar diesel generators 2.5 MW units — count conflicts side-by-side:
  50×2.5 MW / 108 MW conditioned UPS (IO-era spec) vs 8×2,500 kW N+1 (later colo listing) vs
  4×2.5 MW added in Etzel scope. Systecon 1250 modular chiller plant (4th) already in repo.
  26.4 kV redundant PSE&G feeds, dedicated on-site substation, 72-hr fuel (IO-era). reported.
  https://staging.cloudandcolocation.com/datacenters/io-data-centers-edison-data-center/
  https://www.lightwavenetworks.com/datacenters/new-jersey/
- NEW: BESS "coming soon" for load flexibility (operator page, accessed 2026-12-27); vendor/MW undisclosed.
  https://www.ironmountain.com/data-centers/locations/na/new-jersey
- Commissioning: UNDISCLOSED by agent; Iron Mountain hires in-house Data Center Commissioning
  Managers (Cx Manager posting: design review → Black Building Testing, Tier III/IV) — model
  evidence only, not NJE-1 agent. reported. https://jobs.jobcopilot.com/8c3c2d1b06312236159f75d385ea236e
- Lenders/counsel NEW (IO acquisition, incl. Edison): $1.315B + up to $60M earnout, closed
  $1.34B 2018-01-10; financed with $617M follow-on equity (14.5M shares; JPM/BofA/Wells/Barclays/
  Evercore bookrunners) + new senior unsecured debt; Iron Mountain counsel Morgan Lewis,
  Sullivan & Worcester, Weil; IO counsel Simpson Thacher; advisors Ardea/Evercore/Centerview/
  Barclays/JPM (buyer), Goldman (seller). verified (company releases). Site-level allocation undisclosed.
  https://investors.ironmountain.com/news/news-details/2018/Iron-Mountain-Closes-Acquisition-of-IO-Data-Centers-US-Operations/
  https://investors.ironmountain.com/news/news-details/2017/Iron-Mountain-Incorporated-Launches-Common-Stock-Offering/default.aspx
- Anchor tenant: LexisNexis suite (already hinted in repo) confirmed as leased modular suite;
  MW/$/kW/term undisclosed. reported. https://baxtel.com/data-center/lexusnexis-edison-nj
- Interconnection: PSE&G, 30 MW capacity / 26.1 MW total potential (2021 sheet) / 23.6 MW planned
  colo (Hawk) — conflicts shown. Queue/tariff/contract demand UNDISCLOSED.
- Promised vs delivered: operating; 7.2 MW / 18,000+ panel rooftop solar delivered per operator;
  4 MW expansion under construction 2026 (repo). No jobs/tax promise found.

## 5. Equinix Secaucus campus

- Trades/OEMs NEW: NY5 = 800 Secaucus Rd, 2-story tilt-up, 129,436 sq ft colo (spec page);
  Bloom Energy fuel cell proposed at NY5 (NJDEP PCP230001, hearing 2023-12-05; construction
  expected Jan 2024; NY5 10 generators, NY2 7 generators, single-source NSR/Title V);
  Bloom–Equinix programme >100 MW across 19 US IBXs (75 MW operating + 30 MW construction,
  Feb 2025) — NY5 MW allocation undisclosed. verified/reported.
  https://dep.nj.gov/wp-content/uploads/ej/bloom-equinix-notice-12052023.pdf
  https://partner.bloomenergy.com/bloom-energy-expands-data-center-power-agreement-with-equinix-surpassing-100mw/
- NEW lease economics (755 Secaucus Rd): landlord 777 Sinatra Drive Corp. (Hartz), lease
  2006-09-14, commencement 2006-10-01, expiry 2021-09-30 in filed exhibit; ground rent
  $677,934/yr + building rent $3.0M/yr (2006–2011 step); broker Trammell Crow. Renewal/current
  rent undisclosed in sources searched. verified (SEC exhibit).
  https://investor.equinix.com/sec-filings/all-sec-filings/content/0001193125-10-104230/dex991.htm
  (lease exhibit via investor site; see also contracts index for 275 Hartz Way leases 2000–2002)
  https://contracts.onecle.com/alpha/4656.shtml
- Commissioning: UNDISCLOSED per building. Looked: Equinix specs, NJDEP notice, tracker record
  ("no construction contractor named"). https://datacenterrecord.org/projects/equinix-secaucus-nj
- Lenders/counsel NEW (Switch & Data): $689M announced 2009-10-21, closed $683.4M 2010-04-30
  ($134.0M cash from cash on hand + ~5.5M shares $549.4M; 80/20 stock/cash election);
  Equinix counsel Davis Polk, advisor JPM; Switch & Data counsel Holland & Knight, advisors
  Piper Jaffray/Deutsche/RBC. verified (SEC). https://www.sec.gov/Archives/edgar/data/1371011/000119312509212098/dex991.htm
- Legal NEW (repo said none found — superseded): diesel spill 2026-09-11 at 275 Hartz Way (NY2),
  ~5,000 gal (NJDEP) vs ~5,500 gal (Riverkeeper) into Anderson Creek; ~4,000 gal recovered;
  reported to NJDEP hotline ~7 hrs after start; Clean Harbors cleanup; LSRP retained 2026-10-05;
  NJDEP enforcement evaluation pending, investigation into at least spring 2027; facility below
  major-facility discharge-prevention threshold. verified (House/NJDEP via town).
  https://pou.house.gov/media/press-releases/pou-reveals-new-details-massive-data-center-diesel-spill
  https://secaucusnj.gov/government/news/1473-update-from-njdep-regarding-the-equinix-fuel-spill-cleanup-status
- Anchor tenants / $/kW: UNDISCLOSED (financial/cloud on-ramps generic). 275 Hartz Way expansion
  tracked 50 MW under construction Sep 2026 (tracker) — reported, unconfirmed by Equinix release found.
  https://signaldata.org/nj/data-centers/
- Interconnection/tariff/queue/contract demand: UNDISCLOSED. PSE&G service only.

## 6. Digital Realty NJ portfolio

- Trades/OEMs NEW detail: Piscataway campus 730,000 sq ft / 3 buildings, on-site 69 kV substation,
  2N utility, 80 MVA; 3 Corporate Place 26 MW utility, 7 major customers (financial/government/
  managed services/communications); new substation commissioned + 127,000 sq ft annex (Highland).
  verified (firm). https://www.highlandassociates.com/dlrpiscataway
- MW conflicts side-by-side: repo 45 MW/13 sites vs tracker readings 77 MW operating (3 of 5 sites),
  EWR20 33 MW / EWR21 30 MW / EWR12 14 MW, vs 50 MW each EWR11/EWR20/EWR21 in another register.
  None reconciled. reported. https://realassets.analystai.ai/us-data-centers/operators/digital-realty-in-new-jersey
  https://map.aixenergy.io/state/new-jersey
- Commissioning: UNDISCLOSED by agent (substation "commissioned" is an event, not an agent).
- Lenders/counsel NEW (Telx, incl. NJ interconnection assets): $1.886B, announced 2015-07-14,
  closed 2015-10-09; $1.85B unsecured bridge commitment (LIBOR/Base + rating margin, 364-day)
  backstop, funded by 6.350% Series I preferred, $500M 3.400% 2020 + $450M 4.750% 2025 notes,
  10.5M forward shares (BofA/Morgan Stanley/Citi forwards); DLR counsel Latham & Watkins,
  advisors BofA Merrill/Morgan Stanley; sellers ABRY/Berkshire counsel Kirkland & Ellis,
  advisors Barclays/DH Capital. Clifton build-to-suit lease restatement ($3.4M equity effect)
  noted in pro formas. verified (SEC). https://www.sec.gov/Archives/edgar/data/1297996/000119312515251810/d44424dex991.htm
  https://www.sec.gov/Archives/edgar/data/1297996/000119312515341341/d60963d8k.htm
- Anchor tenants/$/kW/term: UNDISCLOSED by name (7 customers at 3 Corporate Place, sectors only).
- Interconnection: 69 kV / 80 MVA substation capacity is the contract-demand proxy on record;
  queue position/tariff/$/kW-month UNDISCLOSED.
- Promised vs delivered: operating portfolio, DPR 10 delivered projects (repo). No jobs/tax promise found.

## 7. Centersquare EWR3-A

- Trades/OEMs/commissioning: still UNDISCLOSED for EWR2/EWR3/EWR5 (Cyxtera-era). Looked:
  operator spec sheet (repo), Brookfield/Cyxtera deal coverage, ABS/KBRA releases (pool-level only).
- Lenders NEW (portfolio, NJ sites in pool, allocation undisclosed): Brookfield $2.5B financing
  commitment for Cyxtera acquisition + Evoque combination (Paul Weiss finance counsel to Brookfield);
  Cyxtera DIP $200M + $50M RSA new money (2023); Centersquare ABS series 2025-1 $500M / 2025-2 $440M
  (Mar 2025, 5.5–5.9% pricing reading, ARD Mar 2030/RFD Mar 2055, 26 DCs, $438.8M AMRR),
  2025-3/4 $425M+$390M (Aug 2025, 32 DCs, $560M AMRR, 228.8 MW), 2025-5/6/7 $150M+$375M+$575M
  (2025-12-04, 40 DCs, $755.4M AMRR, 2.7-yr remaining contract term; 2025-5 pricing 5.3% reading,
  ARD Dec 2029); Wilmington Trust indenture trustee; BMO/TD/Wells/BMO among initial purchasers.
  verified/reported (KBRA/filings via registers). https://www.paulweiss.com/professionals/partners-and-counsel/suhan-shim
  https://www.kbra.com/publications/yvpFTSML/kbra-assigns-ratings-to-centersquare-series-2025-3-4-and-takes-other-rating-actions
  https://www.infracompute.co.uk/deals/centersquare-issuer-2025-5-0v23c0f
- Counsel NEW: Paul Weiss (Brookfield financing). Developer/town/plaintiff counsel for NJ sites:
  UNDISCLOSED / no NJ suit found.
- Anchor tenants: pool-level only — largest customer 8.0% of AMRR, top 20 ~39% (2025-1/2 pool);
  NJ tenant names/$/kW/term UNDISCLOSED. https://www.infracompute.co.uk/deals/centersquare-issuer-2025-1-1lbcdkm
- Interconnection/tariff/queue: UNDISCLOSED. Capacity conflict stands (54.8 vs 18 MW EWR3).
- Promised vs delivered: operating; EWR3 expected/announced 2007, 217,916 sq ft (tracker).
  No jobs/tax promise found. https://watchpennies.com/new-jersey/somerset-county-nj/bound-brook-nj/data-centers

## 8. CyrusOne NYM1 (+NYM2)

- OEM NEW: Liebert (Vertiv) 60-ton CRAH units, variable-speed fans (operator spec; spelled
  "Leibert" on page). verified. https://www.cyrusone.com/data-centers/north-america/somerset-nj
- Origin/trades NEW: Sentinel + Russo Development bought site with existing 230,000 sq ft building
  2010, first phase completed 2011; 22.51 acres, Franklin Township parcel 517.06/15.06.
  Architect/GC still unnamed. reported. https://baxtel.com/data-center/cyrusone-somerset
- Commissioning: UNDISCLOSED (operator claims enterprise design/construction/commissioning standards).
- Lenders/counsel NEW: $492.3M aggregate cash incl. $1.5M costs (10-K) vs $490M headline —
  conflict shown; financed forward-equity settlement + revolver borrowings; Mar 2017 notes
  $500M 5.000% 2024 + $300M 5.375% 2027 followed; DLA Piper counsel to CyrusOne, Skadden to
  Sentinel, DH Capital advisor to Sentinel; Kelso/Russo significant Sentinel investors.
  verified (SEC/press). https://getfilings.com/sec-filings/180222/CyrusOne-Inc_10-K/
  https://drj.com/cyrusone-announces-transaction-to-acquire-two-data-centers-from-sentinel-data-centers/
- Anchor/lease NEW: at Dec 2016 Somerset 11 MW ~95% leased, weighted-avg remaining lease term
  nearly 8 years; both Sentinel facilities ~85% leased, 21 MW combined; expansion option
  +34k sq ft/+8 MW for <$15M, +230k sq ft/+37 MW at usual build cost. Tenant names/$/kW undisclosed.
  verified (press release). https://www.datacenterdynamics.com/en/news/cyrusone-buys-two-sentinel-data-centers-for-490m/
- Interconnection: PSE&G; NYM1 23 MW IT (operator) vs 26.875 MW (tracker) conflict shown.
  Queue/tariff/contract demand UNDISCLOSED. https://www.datacenter.fyi/facility/nym1-somerset-data-center-nj-8007602b
- Promised vs delivered: 11 MW leased-era → 23 MW listed today = expansion delivered in capacity
  terms; jobs/tax promise none found.

## 9. T-Mobile Parsippany — not a data center (verification strengthened)

- NEW: 4 Sylvan Way = office/training + Network Operations Center (1 of 4 nationally), tenant
  since 2002, built 1984/renovated 2006, 105,135 sq ft; marketed Jun 2019 ~$16M, >7 years left
  on 10-yr net lease, rent below market with annual steps; sold Nov 2019 to private regional
  investor via JLL (price undisclosed in snippet); earlier CMBS record: $16.00/sq ft rent
  (May 2016 rent roll), appraisal $18.0M Sep 2014 → $7.3M Nov 2015 on vacate assumption.
  reported/verified. https://re-nj.com/hff-tapped-to-sell-105000-sq-ft-t-mobile-campus-in-parsippany/
  https://dbrs.morningstar.com/research/297346/dbrs-confirms-ratings-of-wachovia-bank-commercial-mortgage-trust-series-2004-c15-and-changes-trends-on-three-classes
- All deep-gap fields (trades/OEM/Cx/lender/counsel/anchor/interconnection): NOT APPLICABLE /
  UNDISCLOSED as data-center records. 40 MW figure remains unconfirmed; exclude from MW totals.
  Parsippany cap >10 MW adopted Nov 2026 grandfathering existing facility (meeting recap, reported).

## 10. CoreWeave Edison — still unconfirmed

- No primary source found in this pass either: only USDataMap/ElectricChoice tracker rows
  (100 MW, under construction, expected 2026, city-level, "aggregated public records").
  CoreWeave community page discusses Kenilworth only. Edison large-AI-data-center ban was
  pending planning-board review Dec 2026 (meeting recap) — inconsistent with a confirmed
  100 MW build, shown side-by-side. All fields UNDISCLOSED. reported (tracker only).
  https://usdatamap.com/facility/coreweave-edison-nj-nj-cw-2
  https://www.coreweave.com/blog/coreweave-ai-data-center-commitments

## 11. Statewide: interconnection queue, tariff, commissioning (all NJ-10)

- Tariff: NO utility large-load tariff filing found at PSE&G/JCP&L/ACE/Rockland as of Dec 2026;
  Fair Share Act P.L.2026 c.32 (2026-07-07) requires BPU standards by Jul 2027 (Docket
  EO26080463, RFI comments to 2026-12-14), utility tariffs within 180 days after → enforceable
  rate ~early 2028 earliest. 85%/10-yr guarantee, ≤50 MW threshold, curtailment priority.
  Therefore $/kW-month contract-demand terms for every NJ-10 site are UNDISCLOSED / not yet
  tariffed — a structural finding, not a search failure. reported.
  https://newjerseyrecord.org/guides/new-jersey-data-centers/nj-data-centers-electric-bills
  https://gridpermit.backburnerlabs.net/blog/new-jersey-data-center-fair-share-act-bpu-rfi
- Queue: PJM generation queue ≠ load service. PSE&G large-load inquiries 9.4 GW (Q2 2025 call,
  ~90% data centers, 10–20% expected online) / ~11 GW pipeline May 2026 reading / 4.7 GW
  inquiries in another reading — conflicts shown; PSE&G serves 40 DC sites, 297 MW summer peak
  (Sep 2026 filing) vs 39 sites/394 MW (Sep 2025). No site-level queue position published for
  any NJ-10 project. reported. https://signaldata.org/nj/data-centers/atlantic/
  https://njtoday.news/2026/12/21/critics-blast-sherrills-policies-as-new-jersey-data-centers-grow-with-national-ai-boom/
- Commissioning agents: 0/10 named after this pass. Searched: operator pages, firm project
  pages (DPR/Highland/Etzel/Kiely), borough/planning records, NJDEP notices, court filings,
  generic Cx-agent NJ search (returned job postings only). In-house Cx-manager hiring
  (Iron Mountain) and vendor-selection duties (Equinix, repo) are the model evidence available.

## 12. Counts

- Newly found discrete facts (enumerated above, incl. dated conflict readings): **86**
  (NEST 14, Vineland 24, QTS 8, Iron Mountain 9, Equinix 8, Digital Realty 7,
  Centersquare 6, CyrusOne 6, T-Mobile 3, Edison 1, statewide — counted in project rows).
- Already-in-repo items verified and excluded from new count: ~35 actor/trade/origin rows.
- Still undisclosed findings recorded with where-looked: **41** field-level findings,
  including commissioning agent 10/10, queue position 10/10, tariff $/kW-month 10/10,
  GC/trade values 7/10 (exceptions Iron Mountain priced packages, Vineland/Kenilworth
  power packages), anchor $/kW disclosed 0/10 (1 modeled: Microsoft–Nebius),
  defence/town counsel gaps at Vineland/Kenilworth/QTS.
- Conflicts kept side-by-side: **14** (MW bases NEST/Vineland/QTS/Iron Mountain/Digital/
  CyrusOne/Centersquare, jobs Kenilworth, PILOT/settlement dollars, loan-agent phrasing,
  JV exposure readings, grid MW Vineland, generator counts, spill gallons, queue GW).


---

## §D 33-campus gaps (slice D)

# Slice D — 33-campus gaps research (ai-datacenter-atlas)
Date: 27 Dec 2026. Repo HEAD verified 722063f. No repo files edited/pushed.
Sources searched: operator/company releases, SEC filings, government/permit records (PSC/OPSB/EGLE/MDEQ/IDEM/FAST-41/county), trade press (DCD/ENR), and Dec-2026 tracker aggregators (DataCenterCensus, AtlasPeak, Compute Monitor, AmericanTradesIndex, Epoch-derived pages). Confidence: **verified** = primary company/government/filing; **reported** = trade press/tracker citing documents; **modeled** = tracker estimate. Tracker-only facts are never upgraded.

## 0. What was already in repo (verified by reading data.js/GAP_AUDIT/RESEARCH_BRIEF)
- origin: 33/33 placeholder only ("X project — see land record below") — 0 structured.
- legal: 7/33 populated (hyperion, clonee, rainier, colossus-1, colossus-2, dalles, qts-richmond); 26 empty.
- anchor: 33/33 text but most = customer list; priced/researched only Rainier/Stargate/Hyperion/Colossus per GAP_AUDIT.
- cx: 33/33 "undisclosed by name".
- gc: mostly "portfolio assignment" (modeled, not site-specific); site-named only hyperion, stargate-abilene (DPR/Rosendin/Southland).
- No lender field, no design-team field in schema.

## Prioritization (stated)
Score = MW × capex × emptiness × contract-disclosure probability. Tier A deep (Stargate 6 + Hyperion/Prometheus + Fairwater×2 + Rainier + Colossus×2 + QTS + CoreWeave + sovereign UAE/Humain/Reliance): priced leases/debt exist because SPV/project-finance forces disclosure. Tier B legacy hyperscale (Prineville/Clonee/Quincy/Ashburn/Council Bluffs/New Albany/Dalles/Hamina): origin/design/legal history recoverable, lenders = balance sheet (undisclosed by design). Tier C colo/China (Equinix/Digital/CyrusOne/Nebius/Lambda/Alibaba/Huawei): tenant/lender confidentiality is the finding; DFW/Ashburn are clusters, not single campuses — schema mismatch flagged.

## Headline counts (newly found)
- Originator/sponsor structured: **33/33** proposed below (incl. SPV/LLC names where public).
- Legal register material new/expanded: **24/33**; 9 with no facility litigation found in searched sources (hamina, nebius-fi, stargate-uae, humain, reliance-jamnagar, alibaba-zhangbei, huawei-guian, equinix-ashburn*, digital-ashburn* — *Loudoun moratorium applies jurisdiction-wide, no site suit found).
- Anchor contract with price/term/MW or explicit withdrawal/unnamed-tenant finding: **17/33**.
- Site-specific GC/design replacing "portfolio assignment": **19/33**.
- Site-level lenders/debt priced: **10/33** (hyperion, abilene, frontier, port-washington, saline, dona-ana, colossus-2, cyrusone-dfw[DFW1], lambda-kc[reported], humain).
- Commissioning agent named: **1 reported claim** (Equinix Ashburn, undated firm self-publish) + 1 in-house function (Khazna/Stargate UAE); **31/33 still undisclosed** after search — this remains the emptiest field, consistent with GAP_AUDIT.
- Material corrections to repo facts: **8** (lordstown, lambda-kc, fairwater-ga, nebius-fi, saline MW/$, port-washington $/MW, dona-ana $165B basis, colossus anchor).

---

# TIER A

## hyperion (Meta, LA, 5GW/$50B repo)
Already: GC JV Turner/DPR/Mortenson; PSC/Evest legal; Entergy anchor.
NEW origin/sponsor: Meta Superintelligence Labs titan cluster, announced by Zuckerberg 14 Jul 2025 (reported) https://datacentremagazine.com/news/mark-zuckerberg-reveals-100bn-meta-ai-supercluster-push ; site selection led by VP Rachel Peterson, criteria large contiguous plot + fast energy (reported, CNBC via tracker) https://www.wanichrisk.com/articles/hyperion-how-a-50b-data-center-works
NEW anchor/lenders (verified, Meta release 21 Oct 2025): JV Blue Owl funds 80% / Meta 20%; ~$27B development cost pro-rata; Blue Owl cash ~$7B; Meta contributed land/CIP, received ~$3B distribution; Meta leases all facilities, 4-yr initial term + extensions, capped residual-value guarantee 16 yrs; Meta construction+property manager. https://about.fb.com/wp-json/wp/v2/posts/44973
NEW debt (reported): Beignet Investor LLC $27.3B senior secured notes, 6.581%, due 30 May 2049, A+ S&P, Morgan Stanley arranger/sole bookrunner, PIMCO anchor (~$18B reported), BlackRock >$3B reported. https://www.atlaspeakresearch.com/datacenters/campus/richland-parish-data-center-hyperion (accessed 27 Dec 2026) ; advisers Latham & Watkins (Meta), Kirkland & Ellis (Blue Owl), Arup technical/environmental engineer (reported, 4 Dec 2026) https://datacentremagazine.com/news/hyperscale-strategy-meta-hyperion-data-centre-blue-owl-venture
CONFLICT: distribution ~$3B (Meta release) vs $2.6B (Meta 10-Q via tracker); equity split $7B cash vs $23.04B/$5.76B commitments — commitments ≠ cash, keep side-by-side. Campus $27B JV scope vs $50B+ regional total (repo) — different scopes.
Undisclosed: architect of record, Cx agent, trade-package values. Looked: Meta/Turner pages in repo, JV releases, tracker financing records.

## prometheus (Meta, New Albany OH, 1GW)
Already: anchor internal only; GC portfolio.
NEW origin: Zuckerberg announcement 14 Jul 2025, first reported SemiAnalysis 11 Jul 2025; Meta affiliate Sidecat LLC is applicant/landowner for adjoining expansion (reported) https://aiwiki.ai/wiki/meta_prometheus ; https://compute-monitor.com/deals/pw-meta-neo
NEW GC: Turner Construction named contractor (reported, Nov 2025 site incident, 1,000+ workers evacuated) https://everydatacenter.com/meta-socrates-south-new-albany.html
NEW legal/power anchor: Socrates South/North/Younger + NEO gas plants ~1,150MW total opposed by Save Ohio Parks/Free Press (emissions, no-hearing approvals); OPSB case 26-0627-EL-BGN NEO 500MW approved 17 Dec 2026 6-1 under 50 conditions; Williams Will-Power OH LLC builder/operator, 12.5-yr primarily fixed-price PPA, $2.1–2.3B Williams capex, Pantheon Power 49% Blackstone Credit & Insurance (Jul 2026); Ohio EPA draft air permit P0140740 comment to 30 Dec 2026; AEP Ohio interim 250MW/3yr request pending; New Albany local moratorium reported by tracker (unverified ordinance text — do not assert without city record). https://compute-monitor.com/deals/pw-meta-neo (updated Dec 2026); https://everydatacenter.com/meta-socrates-south-new-albany.html
Undisclosed: architect, Cx, lenders (Meta balance sheet presumed — not stated in sources, label modeled if used), PPA price.

## stargate-abilene (Crusoe/Oracle, TX)
Already: DPR/Rosendin/Southland; Oracle lease 15yr reported; $15B JV.
NEW origin: Lancium Clean Campus land lease; Crusoe developer, construction Jun 2024, JV announced 15 Oct 2024 ($3.4B phase 1) (reported) https://compute-monitor.com/deals/sg-crusoe-jv
NEW lenders (reported): JPMorgan-led construction loans $2.3B (Jan 2025, 206MW phase 1) + $7.1B (May 2025, phase 2, Newmark arranger) = $9.6B JPMorgan-stated; FT/WSJ ~$10B — conflict side-by-side. Blue Owl vehicle 92.3% / Crusoe 7.7% of first two buildings; filed rents phase 1 only, +3%/yr. https://www.useluminix.com/reports/company-overviews/oracle-ai-debt-openai-contract/source/3 ; https://compute-monitor.com/deals/sg-crusoe-jv (updated 21 Dec 2026)
NEW anchor change: Mar 2026 Bloomberg/Reuters — Oracle/OpenAI declined ~600MW expansion lease; Microsoft reported leasing ~700MW (Crusoe later ~900MW) expansion, first building mid-2027 (reported). Campus complete per Oracle 14 Dec 2026, 832MW IT/455k GB200 vs 1.2GW campus figure — basis conflict.
Undisclosed: architect, Cx, loan pricing, OpenAI–Oracle contract price/term.

## frontier (Vantage, Shackelford TX, 1.4GW/$25B)
Already: anchor Oracle/OpenAI text only; GC portfolio (wrong).
NEW origin/GC/design: Vantage announced 19 Aug 2025, largest investment; **Kiewit GC and design firm on all 11 buildings** (state filings Jun 2026, $10.64B building filings, $945M–$1.315B/building) (reported) https://americantradesindex.com/the-index/vantage-frontier-stargate-who-gets-paid
NEW lenders (reported, Bloomberg Oct 2025): $38B Vantage debt package — $23.25B Frontier + $14.75B Port Washington; JPMorgan+MUFG leads, Wells/BNP/Goldman/SMBC/SocGen syndicate; senior secured, 4yr+1+1, ~SOFR+250bp reported; committed, no closing announced as of 27 Oct 2026 tracker check. https://www.atlaspeakresearch.com/datacenters/campus/vantage-frontier-campus ; https://www.useluminix.com/reports/company-overviews/oracle-ai-debt-openai-contract/source/3
NEW legal/power: VoltaGrid ABI-1 gas plant TCEQ permit 19 Nov 2026, 709→2,582MW, 620 engines/10 blocks, behind-meter; Title V application required before operation; Texas permitting pause Sep–13 Nov 2026 context; separate San Antonio Vantage/VoltaGrid federal suit (EIP/Sierra Club/Public Citizen) — NOT this site, do not merge. https://www.buildwcg.com/blog-posts/vantage-frontier-data-center-voltagrid-2-58-gw-power-plant-2026
NEW anchor: Oracle lease full 1.4GW (Bloomberg Aug 2025 reported); Oracle Nov 2026 $20B raise ($10B equity + $10B notes 7–8.65%) stated completing OpenAI build financing (reported) https://blockspace.media/insight/oracle-openai-texas-campus-funding/
Undisclosed: Cx, electrical sub, lease rent/term, equity split (DigitalBridge/Silver Lake are Vantage backers, site equity undisclosed).

## saline (Related Digital/Oracle, MI, repo 1GW/$16B)
Already: anchor text only.
NEW origin/legal (reported): Related Digital + landowners sued Saline Township 12 Sep 2025 exclusionary zoning after 4-1 rezoning denial; consent judgment 15 Oct 2025 Washtenaw Circuit allowed project; announced 30 Oct 2025 as "The Barn". https://datacentercensus.com/dc/saline-township-mi (updated 27 Dec 2026)
NEW GC/trades: **Walbridge GC** (largest in its history), Kais-Air mechanical/electrical skids, Blaze earthwork, John E. Green, Motor City Electric; 7 local trade partners, scopes unpublished; PLA 2,500+ union trades. https://americantradesindex.com/the-index/stargate-michigan-saline-who-gets-paid
NEW lenders (reported): $14B fixed-rate project bonds closed 30 Apr 2026, BofA structuring agent, Goldman/Wells advising, PIMCO anchored ~$10B, coupon 7.5% due 2045 Bloomberg; Blackstone funds ~$2B equity, borrower RD Michigan Property Owner I LLC; Blue Owl declined Dec 2025, Blackstone replaced. Gibson Dunn counsel to Related. https://www.atlaspeakresearch.com/datacenters/campus/related-digital-the-barn-stargate-saline-township-campus
NEW legal register: MPSC U-21990 DTE contracts approved 18 Dec 2025 (1,383MW, Oracle sub Green Chile Ventures), AG Nessel + env groups appealing Michigan Court of Appeals; EGLE air permit 13 Jan 2026 (14 diesels); EGLE wastewater MI0060445 issued 30 Nov 2026 eff. 1 Dec, phosphorus 0.1mg/L, 609 comments, design adequacy disputed by UM professor; State Tax Commission 15 Dec 2026 approved Oracle 50% IFEC abatement 12yr to 2040; Washtenaw County declined $500k OpenAI grant 2 Dec 2026.
CONFLICT: $16B financing vs $43.1B IFEC total project cost ($9.92B real + $33.18B personal property) — repo inv must carry both bases. MW: 1,000 announced vs 1,383 contracted vs 1,400 secured.
Undisclosed: architect, Cx, Oracle lease rent/term, Related equity share.

## dona-ana / Project Jupiter (STACK/Oracle, NM)
Already: anchor text only; GC not consolidated.
NEW origin/sponsor: BorderPlex Digital Assets (chair Lanham Napier) leaseholder/co-developer + STACK Infrastructure (Blue Owl-owned) developer + Oracle tenant/OpenAI user; state MOU signed by Gov. months before county vote (advocacy source — reported, verify vs MOU text) https://projectjupiter.watch/ ; https://registry.deploy.report/datacenters/stargate-dona-ana-county-new-mexico
NEW legal/finance: Doña Ana County IRBs up to **$165B/30yr approved 19 Sep 2025 (4-1), minimum initial $50B** — repo $8B is not comparable basis; air permit (Yucca Growth Infrastructure, Bloom fuel cells up to 2.45GW, revised cap 1,600MW) hearing vacated 5 Nov 2026, no new date; emergency groundwater well suit pending 1st Judicial, NM Supreme Court denied petitions Sep 2026 after stay lifted 17 Sep; AG investigation 9 Jul 2026 into allegedly forged support comments; county breach notice Nov 2026 re overdue jobs report (filed 13 Nov, unpublished); Oracle force-majeure notice Sep 2026 on power timing (gas pipeline to 1 Feb 2027, Energy Transfer Green Chile $60M/18mi FERC-authorized), Oracle says on schedule — side-by-side. https://datacentercensus.com/dc/project-jupiter-dona-ana-county-nm (updated 23 Dec 2026)
NEW lenders (reported): ~$18B construction loan "Project Miner", HSBC sold ~$300M slice mid-80s, ING auctioned $25M slice weak demand (Bloomberg via tracker); Blue Owl ~$3B equity reported. Pricing/lead undisclosed.
Undisclosed: GC/architect/Cx by name, Oracle lease terms, permanent water rights outcome.

## lordstown (SoftBank/Oracle repo) — CORRECTION
NEW (reported, WSJ 12 Dec 2026 via Baxtel): **OpenAI withdrew from Lordstown Stargate agreement**; SoftBank sold SkyVault (42MW pilot builder) back to founders; Crescent Dune LLC bought former GM/Foxconn plant 2025; zoning permit Sep 2025 disputed/possibly lapsed Mar 2026; village data-center moratorium since Jan 2026, extended Jun 2026 +180 days, property subject per Oct 2026 agreement; Ohio Supreme Court Oct 2026 upheld moratorium vs Bristolville 25 ($3.6B, different developer); SoftBank ¥72.5B impairment H1 to Sep 2026. https://baxtel.com/news/openai-s-lordstown-stargate-site-is-down-to-a-42-mw-pilot-and-that-is-in-doubt
Do NOT merge with SB Energy PORTS-Pike Piketon 8GW/$500B, OpenAI $430B/20yr lease, Nvidia $105B backstop, $33B Japanese financing — different Ohio site (reported Dec 2026) https://www.energyconnects.com/news/utilities/2026/december/masayoshi-sons-500-billion-data-center-bet-tested-by-unit-ipo-pause/
Repo status "Under construction 1GW/$8B" is stale; anchor = withdrawn, GC/lender/Cx undisclosed.

## port-washington / Lighthouse (Vantage/Oracle, WI)
Already: anchor text; GC not consolidated.
NEW origin: Vantage developer/owner via VDC Wisco Realty Investments 1 LLC, announced 22 Oct 2025, groundbreaking Dec 2025, 672ac/4 buildings (reported) https://datacentercensus.com/dc/port-washington-lighthouse-wi (updated 27 Dec 2026)
NEW lenders: $14.75B leg of $38B package (see frontier) (reported).
NEW legal: DNR air permits 25-MIN-094 / 24618528A-F01 issued 12 Jun 2026 (45 diesels/87MW); Sierra Club v DNR settled 16 Oct 2026 (permits stand, DNR statewide AI review by 31 Jan 2028, Vantage-funded); Oracle v PSCW 2026CV000256 filed 19 Jun 2026 re collateral rule, moved to drop 17 Aug 2026; Great Lakes Neighbors United TIF suit dismissed orally Sep 2026 ($175M upfront vs $458M with interest claimed); Apr 2026 referendum ~66% requiring votes on future TIF ≥$10M; ATC transmission docket 137-CE-221 closed Sep 2026, refiled 137-CE-229 incomplete 19 Oct 2026, completeness 2 Dec 2026, $2.48–2.72B routes, 2,768 comments, Responsible Energy Alliance opposition. https://datacenterfootprint.org/sites/vantage-lighthouse
CONFLICT: repo 1GW/$8B vs $15B stated, 902MW critical IT, 1.3GW initial/3.5GW later local reporting.
Undisclosed: GC/architect/Cx, Oracle lease rent/term.

## fairwater-wi (Microsoft, Mount Pleasant)
Already: GC portfolio (wrong).
NEW origin: Foxconn-site land, village agreements 30 Mar 2023 for ~315ac TID5; announced May 2024 $3.3B + Sep 2025 $4B second building (verified company/tracker) https://datacentercensus.com/dc/fairwater-mount-pleasant-wi
NEW GC/design/trades (reported): **Walsh Construction GC** Fairwater buildings; Kiewit MKE16/17; Boldt foundations/steel (200 craft), LaForce doors, Gurtz Electric chiller plant; Dewberry Engineers Area II site plan, Stantec (scope truncated in source — verify); Cummins/Caterpillar generators, MIRATECH emissions, Clarke fire pumps on air permits. https://americantradesindex.com/the-index/microsoft-fairwater-mount-pleasant-who-gets-paid
NEW legal: WDNR permits 24-MIN-238 / 25230249A-F03, hearing 2 Dec 2024; **Sturtevant residents v Microsoft noise class action, E.D. Wis. filed 1 Jul 2026, pending**, Microsoft says mitigation resolved — side-by-side; village approved up to 15 more buildings Jan 2026, amended 7-building Durand plan Oct 2026; Caledonia plan withdrawn Oct 2025 after ~2,000-signature petition (adjacent, not this campus); We Energies 15-yr service contract 16 Jul 2026. https://datacentercensus.com/dc/fairwater-mount-pleasant-wi
Anchor: Microsoft/OpenAI internal; no priced tenant contract public. Lenders: balance sheet, undisclosed. Cx undisclosed.

## fairwater-ga (Microsoft Atlanta) — CORRECTION: QTS lease, not Microsoft greenfield
NEW origin/anchor (reported): QTS (Blackstone) Project Excalibur, Fayetteville GA; bought 615ac 15 Aug 2022 $153.8M from Fayette County Development Authority (CBRE broker); rezoning 5-0 30 Jun 2022, ~24 residents opposed; development agreement 15 Jun 2023 National Acquisition Company LLC; Microsoft tenant reported (Bloomberg 2024), first building operational Oct 2025 >1M sqft; QTS does not disclose customers, Microsoft did not confirm location in some records — label reported not verified. https://datacentercensus.com/dc/qts-fayetteville-ga ; https://kiankyars.github.io/datacenter-atlas/projects/qts-fayetteville-georgia/
NEW legal: Fayetteville 90-day moratorium 29 Jan 2026, Ordinance 26-O-12 5 Mar 2026 banning new data centers, Fairwater grandfathered; county water: ~13M gal unrecorded (smart-meter), ~$147k retroactive bill May 2025, 109M gal construction use dispute. https://aigridwatch.com/projects/microsoft-fairwater-atlanta ; https://suedatacenters.org/data-centers/operators/microsoft
CONFLICT: repo 1GW/$5B Atlanta greenfield vs QTS campus 250MW planned critical / Epoch 636MW–1.5GW estimates (modeled). GC/architect/Cx/lender site-level undisclosed (Plateau Excavation site work reported).

## rainier (AWS/Anthropic, New Carlisle IN)
Already: Anthropic anchor, contested approvals, $7M highway.
NEW GC/design (reported): **four GCs Clayco, Suffolk, Ryan Companies, Walbridge**; Gensler architect, S.A. Miro engineer, Concrete Strategies concrete, Ozinga, Kimley-Horn permit agent, WJE; owner Amazon Data Services Inc. https://americantradesindex.com/the-index/amazon-new-carlisle-indiana-data-center-who-gets-paid
NEW legal: IDEM Part 70 permit 1 May 2025; IDEM violation letter 8 Jun 2026 (1,600kW generators installed vs 1,500kW approved, no penalty reported); wetland halt Aug 2025 Amazon+Walbridge, next phase 4.94ac wetland/3,986ft streams, hearing 8 Jul 2026; IURC Cause 46097 large-load tariff settlement; Citizens Action Coalition moratorium call. https://blackstartsupply.com/data-centers/in-new-carlisle-amazon/
Anchor contract price/term Anthropic–AWS: undisclosed (Amazon $5B Anthropic investment in repo is equity, not lease). Lenders balance sheet. Cx undisclosed. CONFLICT $11B announced vs $13.8B invested St Joseph County 2024-26 (AWS).

## colossus-1 + colossus-2 (xAI/SpaceXAI, Memphis/Southaven)
Already: Clean Air Act suits summary.
NEW origin/entities: Colossus1 3231 Paul R. Lowry Rd, CTC Property LLC; Colossus2 5420 Tulane Rd, turbines 2875 Stanton Rd Southaven, MZX Tech LLC; MDEQ PSD permit 0680-00119, 41 permanent turbines approved 10 Mar 2026; NAACP v X.AI/MZX No.3:26-cv-00074-MPM-JMV N.D. Miss filed 14 Apr 2026 (SELC/Earthjustice), motion to dismiss denied Oct 2026 per repo/tracker; Memphis moratorium Ord.5982 rejected 6-6 20 Oct 2026; greywater plant paused Apr 2026, resume Q1 2027 committed. https://memphisreport.com/2026/10/22/data-centers-and-memphis-air-water-and-power-what-the-public-record-already-shows/ ; https://datacentercensus.com/dc/xai-colossus-2-memphis-tn
NEW anchor contracts (verified via SEC prospectuses cited): Anthropic Cloud Services Agreements May 2026 ~325k GPUs, **$1.25B/month through May 2029**, 90-day termination after initial period; amended to up to $120.5B / ~$3.1B/month at full delivery (Anthropic 424B4 19 Nov 2026) — ceiling vs initial, side-by-side; Google 5 Jun 2026 ~110k GPUs $920M/month Oct 2026–Jun 2029 (reported from filing); Cursor agreement 19 Apr 2026, terminated 14 Aug 2026 on SpaceX acquisition. https://scrutica.com/facilities/fac-epoch-xai-colossus-2 ; https://yuyangllc.com/articles/xai-colossus-compute-landlord/
NEW lenders (reported/verified pieces): Valor Equity SPV GPU lease financing ~$20B reported Oct 2025 ($7.5B equity incl Nvidia up to $2B + $12.5B debt, lenders/pricing undisclosed); Apollo-led $3.5B for Valor Compute Infrastructure LP 7 Jan 2026, $5.4B GPU acquisition/lease triple-net; Stateline Power (Solaris 50.1%/CTC-MZX 49.9%) Stonebriar delayed-draw term loan up to $550M 23 May 2025. https://www.atlaspeakresearch.com/datacenters/campus/xai-colossus-2-campus-memphis-tulane-road
Undisclosed: GC/architect/Cx by name (Supermicro/Nvidia integration in repo only).

## qts-richmond (QTS/Blackstone, Henrico VA)
Already: FAST-41.
NEW origin/legal (verified gov): sponsor QTS Richmond V LLC, Townes Site Engineering PC alt contact; campus dedicated to **single unnamed AI tenant**; VDEQ WP4-25-0769 approved 10 Oct 2025; FAST-41 initiation 3 Apr 2026, DC4-6 south of Route 60, construction target Jan 2028, >$200M expansion; Henrico rezoning 622ac 14 May 2024, land ~$137M (397ac $118.8M Hourigan + 225ac $18M); DEQ application 370 diesel generators. https://www.permits.performance.gov/permitting-project/qts-richmond-campus-5-(ric-5)-data-center-5-(dc5)/agency-postings?pid=124556 ; https://datacentercensus.com/dc/qts-richmond-henrico-county-va
Anchor tenant identity, GC, architect, Cx, site lender: undisclosed — looked FAST-41, census, QTS page in repo. Blackstone portfolio equity is sponsor, not site debt.

## coreweave-denton (Core Scientific/CoreWeave, TX)
Already: OpenAI named customer text.
NEW origin/anchor (verified filings via tracker): Core Scientific owns on City of Denton ground lease (78.85ac, to 31 Dec 2035, buildings revert), licenses **262MW critical IT to CoreWeave 12-yr** (+2×5yr renewals), part of ~590MW/5 sites >$10B licenses ($9.28B owed 30 Sep 2026 filed); CoreWeave funds substantial majority of >$5B build, credits up to $1.5M/MW; OpenAI end-user reported (WSJ/SocGen/CEO statements) but **no Core Scientific filing ties OpenAI to site** — label reported. https://compute-monitor.com/deals/cw-corz-colocation (updated 22 Dec 2026)
NEW legal/trades: council approvals Aug/Nov 2024 unanimous, $6.1B real property investment; worker burn suit Dallas County Oct 2025 (Core Scientific/CoreWeave/OpenAI/contractors named, reported); Denton 90-day moratorium voted 1 Dec 2026, campus exempt; contractors Mission Critical Group, Point Eight Power, Walker Engineering design, IPS (OSHA records Jul 2025). https://datacentercensus.com/dc/core-scientific-coreweave-denton-tx ; https://everydatacenter.com/coreweave-denton-tx.html
CONFLICT MW: 262 IT vs 391/394 contracted power vs Epoch 367 — basis labels required. Cx/lender site-specific undisclosed (both parties borrow against licenses, terms in corporate filings not site).

## stargate-uae (G42/Khazna)
Already: Nscale/G42 operator text — **correction: builder is G42 via Khazna, MGX minority in Khazna; Nscale not in primary consortium** (OpenAI/G42/Oracle/Nvidia/Cisco/SoftBank, 22 May 2025 verified) https://openai.com/index/introducing-stargate-uae/
NEW: first 200MW/2 buildings construction complete, entering commissioning 8 Dec 2026 (Khazna verified via reporting); Khazna handles planning/engineering/construction/commissioning/ops, NexOps ~500MW contracted; contractor Alec named in Arabic/MEED reporting (reported, single chain); US Commerce Nov 2025 cleared up to 35,000 GB300-equivalent, Jul 2026 rule license-free to Apr 2027. https://aiinfrastructureledger.com/blog/uae-us-ai-campus-first-200mw-stargate-uae ; https://compute-monitor.com/deals/sg-uae
Anchor CONFLICT: announced OpenAI/Oracle operate vs G42 Dec 2026 "commercial model evolved, several large cloud customers", first-200MW user unstated. Cost undisclosed by owner ($20B–$30B+ press/minister figures, not filings). Lenders: Khazna Dh4.9B Dec 2026 facilities are Ajman QAJ1 + separate Abu Dhabi site, **not Stargate** — do not attribute. Legal/opposition: none found; export control is the legal register.

## humain (PIF/Aramco, Riyadh)
NEW origin/ownership (verified/reported): launched 12 May 2025 PIF, CEO Tareq Amin; Aramco 49%/PIF 51% closed 1 Nov 2026, ~SAR9.9B/$2.6B cash+assets 2026; target 3GW by 2030 (vs repo 500MW/$10B single campus — programme vs campus). https://www.pif.gov.sa/en/our-investments/our-portfolio/humain/ ; https://integrated.social/blog/ai-investment-middle-east-humain-pif-g42-mgx-2026/
NEW anchor/partners: Nvidia up to 500MW/several 100k GPUs, first 18k GB300 (13 May 2025 verified) https://nvidianews.nvidia.com/_gallery/download_pdf/6823543d3d63329034796266/ ; AMD up to $10B collaboration, AWS >$5B AI Zone, Groq Dammam inference, Qualcomm 200MW, AirTrunk $3B, AMD/Cisco JV up to 1GW; first Riyadh campus 250MW Q1 2027, customers reported Amazon/SpaceX/xAI/Luma (100MW AMD), xAI first GB300 customer (reported).
NEW lenders/GC: National Infrastructure Fund framework up to $1.2B/250MW Jan 2026, two facilities SAR2.5B/$667M signed 8 Nov 2026; Goldman advising ≥SAR20B raise reported May 2026; first infrastructure contract Alyamama Sep 2026 (reported). https://strongyes.co/middleeast/ai-deeptech/humain-ai-campus-2027/
Undisclosed: architect/Cx, site permits/opposition (none found in English sources searched), priced tenant contracts.

## reliance-jamnagar (Reliance, Gujarat)
NEW origin/anchor (verified/reported): Reliance Intelligence; **Meta anchor: 168MW built-to-suit, announced 10 Jun 2026, delivery within 2 years, Reliance builds/owns/operates, Meta leases, Meta bears energy/water cost**; Reliance own first 120MW target commission end-2026, Kutch solar, GB300 >75k H100-equivalent — whether 120MW inside/beside 168MW undisclosed, no commissioning announcement found by 6 Dec 2026. https://buttondown.com/gridvik/archive/india-s-ai-data-centre-market-live-gpus-record/ ; https://www.ril.com/news-media/events/aiming-higher
NEW legal: SEZ approval letter, 85.38ha Navagam, ₹175B project, exports ₹288B, 4,250 direct jobs/5yr (reported Dec 2026) https://www.informistmedia.com/MoneyWire/67204/Centre-grants-approval-to-RIL-for-INR-175-billion-AI-data-centre-in-Jamnagar
CONFLICT: repo 1GW/$5B vs brokerage 3GW/$20–30B (Nuvama modeled) vs contracted 168MW. Digital Connexion (Reliance/Brookfield/Digital Realty) Visakhapatnam 1GW/$11B MoU 26 Nov 2025 is separate site, EPC undisclosed. GC/architect/Cx/lender Jamnagar undisclosed; opposition none found.

# TIER B — legacy hyperscale
## prineville: Origin Facebook first wholly-owned DC, code name Vitesse LLC, site-selection contractor early 2009, Tom Furlong sponsor, Jay Park design architect, Ken Patchett construction/ops; architect **Sheehan Partners**, GC **DPR+Fortis JV**, trades Hooker Creek/R.F. Stearns/Apollo Sheet Metal/Rosendin Electric; $188M phase1, LEED Gold, enterprise zone 15yr, 35 jobs >150% median, $110k/yr community fee (verified/reported 2010) https://www.enr.com/articles/18825-facebook-breaks-ground-on-188-million-facility-in-eastern-oregon ; https://www.fastcompany.com/3010870/discover-the-oregon-logging-town-where-your-facebook-status-lives . Legal: Greenpeace power-source criticism 2010; no facility suit found. Anchor internal, lender balance sheet, Cx undisclosed.
## clonee: Owner Runways Information Services Ltd; Meath permission RA/150605 Jul 2015, An Bord Pleanála PL17.245347 upheld Oct 2015, expansion RA/180671 2018; contractor **Mace** (COVID halt Mar 2020 reported); EPA IE licence P1192-01, 90 diesels; CRU Dec 2025 Large Energy Users policy replaces 2021 freeze: new connections need matched dispatchable gen/storage + 80% new Irish renewables in 6yr (verified/reported) https://baxtel.com/campus/meta-clonee-campus ; http://computecompute.org/ie/meta-clonee-data-centre-campus . Architect/Cx/lender undisclosed.
## quincy: Microsoft first Quincy DC 2006/07, Grant County PUD hydro 2.5–3.8¢/kWh; diesel permit challenge by ex-mayor Patty Martin, Pollution Control Hearings Board overturned challenge 2012 with fuel/hour limits; MWH (ex-Oxford) Approval Order 14AQ-E537 2014, Microsoft appealed then withdrew 2015, revised 17AQ-E002 2017 (verified gov) https://ecology.wa.gov/mwh-tsd-01262017 ; https://www.datacenterknowledge.com/hyperscalers/generator-permit-indicates-microsoft-plans-big-quincy-data-center-expansion . GC/architect/Cx undisclosed in searched sources.
## ashburn (AWS cluster): Origin two decades parcel assembly (repo); NEW legal: Loudoun pause on data-center/substation applications up to 12mo voted 7-1-1 Nov 2026; Amazon GWU campus $427M purchase Mar 2026, Bridgefield 800k sqft by-right filing Jul 2026, zoning determination against, **Project Potomac Promise 20 Oct 2026: no data centers, 25ac/$65M conveyance, $5M housing, withdraw + forego suit** (verified county) http://www.loudoun.gov/m/newsflash/Home/Detail/10944 . Cluster has no single GC/architect/Cx/anchor — split by building or label cluster. Lender balance sheet.
## council-bluffs: Google 2007 $600M origin, expansions 2015 $1B/2022 $600M/2023 $350M/2024 $1B, >$6B total, $7B Iowa pledge 2025 (Cedar Rapids+Council Bluffs); incentives $33M/20yr local, $19.8M sales-tax refund 2015, 2022 abatement 80→45%/20yr ~$16.6M, 31 jobs $28.73/hr; council rejected moratorium 15 Jun 2026; air permit 67330 filed Jan 2026 pending (reported) https://aigridwatch.com/projects/google-council-bluffs-east ; https://everydatacenter.com/google-council-bluffs-expansion.html . MW never stated by Google (237MW Epoch modeled vs repo 1,000 — flag). GC/architect/Cx undisclosed.
## new-albany (Google): Sponsor Montauk Innovations LLC; land 440ac $54.5M Dec 2018 (MBJ Holdings), Ohio Tax Credit Authority 100% sales-tax exemption 10 Dec 2018 est $43.5M/15yr renewable 40yr, city 100% property abatement 15yr, fee waiver $250k, ≥$750k/yr city revenue, 50 employees; GC conflict: **Holder broke ground 1 Nov 2019** vs city page **Walbridge built 1101 Beech Rd** — phases differ, keep both; noise complaints 2025-26, sound engineer, no lawsuit found; Ohio exemption pause May 2026 existing agreements continue. https://aigridwatch.com/projects/google-new-albany ; https://everydatacenter.com/google-new-albany.html ; https://ohioshall.org/dc-google-new-albany.html . Architect/Cx/lender undisclosed.
## dalles: Origin Design LLC/Project O2, Chris Sacca scout 2005, NDAs, $1.87M/30ac, city/county $1.8M fiber loop, 15yr exemption; legal verified: City v Oregonian reverse-records suit 2021, settled Dec 2022, 10yr water records, $53,173 fees Google-covered, Google stopped trade-secret claim nationwide; water 104M gal 2012→355M 2021→434M 2024 (conflict 274.5M 2021 in one source — meter basis); GC **Whiting-Turner** 290k sqft/~$600M smelter building approved 30 Jan 2024; Oregon DEQ air/water permit pause to 1 Jul 2027 (Oct 2026). https://aigridwatch.com/projects/google-the-dalles ; https://suedatacenters.org/states/oregon . Architect/Cx undisclosed.
## hamina: Origin Stora Enso Summa mill (Alvar Aalto architect 1951), closed 2007/08, Google bought Mar 2009 (€40M reported), phase1 Sep 2011, €3.5B invested to date, 7th building 2024 €1B Finland; seawater cooling permits new EIA despite mill permits (reported) https://www.datacenters.google/locations/hamina-finland/ ; https://europe.googleblog.com/2013/11/expanding-our-data-center-in-finland.html . GC/Cx/lender/opposition: none found — undisclosed, looked Google pages + tracker.

# TIER C — colo / neocloud / China
## equinix-ashburn: Origin Beaumeade Business Park 32.6ac/461,700sqft bought from Trizec $53M Oct 2005 (verified 8-K), Equinix tenant in 3 of 6 buildings; JV with Digital Realty affiliate leases 2 Ashburn buildings (2016 8-K). https://investor.equinix.com/sec-filings/all-sec-filings/content/0001157523-05-008660/0001157523-05-008660.pdf Cx: **PROCxA claims Equinix Ashburn mission-critical commissioning** (undated self-publish, reported only, building unspecified) https://m.procxa.com/ . Anchor tenants confidential by model; GC/architect per building undisclosed; Loudoun moratorium jurisdiction-wide.
## digital-ashburn: Design **Highland Associates architecture+engineering, masterplan + PBB/TKD suites, 98ac/1.7M sqft/80MW Greenway** (firm self-publish, verified as claim) https://www.highlandassociates.com/dlrashburn . Origin/GC/Cx/anchor/lender site-level undisclosed; cluster schema issue as Ashburn.
## cyrusone-dfw: Origin David Ferdman founded 2000, Cincinnati Bell $525M 2010, IPO 2013, KKR+GIP take-private ~$15B Mar 2022; DFW1 Carrollton 90MW/670k sqft, **$687.1M SASB CMBS**, Morgan Stanley lead, Wells/Goldman/KKR co-leads (reported) https://www.datacenterdynamics.com/en/news/cyrusone-secures-6871m-cmbs-loan/ ; DFW7 Fort Worth 200MW with Eolian (originator: Eolian identified Chisholm Grid BESS substation 2023, groundbreaking Apr 2025, verified company) https://www.cyrusone.com/resources/press-releases/cyrusone-and-eolian-partner-to-enable-rapid-deployment-of-200-megawatt-data-center-campus-in-fort-worth-texas . Tenant names confidential (CyrusOne statement). GC/architect/Cx undisclosed.
## lambda-kc — CORRECTION: 24MW not 240MW, redevelopment not greenfield
Origin Primary Digital Development redeveloped former Bank of America DC, 11155 Airworld Dr, 16.9ac/259k sqft; Lambda sole tenant long-term lease, announced Oct 2025, >10k Blackwell Ultra for **one unnamed customer**, >$500M initial reported; GC **Russell Construction**, permit-to-commissioning 8mo, DC01 handoff; recapitalization 8 Dec 2026 Numerios.AI (Tadmor) acquired, Primary retains interest, Newmark adviser, price undisclosed; debt ~$375M Morgan Stanley-led consortium + Israeli banks reported (Globes, partly for Kansas purchase — reported not verified); Project Blitz Port KC bond application withdrawn after community opposition, no reason given. https://primaryinfra.com/news/kansas-city-ai-factory-primary-digital-development/ ; https://baxtel.com/news/numerios-ai-acquires-24mw-kansas-city-data-center-leased-to-lambda . Architect/Cx agent undisclosed.
## nebius-fi — CORRECTION: Lappeenranta is new 310MW, repo 75MW is Mäntsälä
Nebius announced 31 Mar 2026 **310MW Lappeenranta, ~100ac, first capacity 2027, Blackwell/Vera Rubin, developer Polarnode constructing, >$10B reported, not tied to single customer**; Mäntsälä 75MW operational separate. Anchor contracts Microsoft $17.4B/5yr Vineland (verified 6-K 8 Sep 2025) and Meta up to $27B are corporate, **not Lappeenranta tenants** — do not attribute. https://computeatlas.net/blog/deep-dive-nebius-nscale-neoclouds ; https://assets.nebius.com/assets/86625727-9e66-46c1-af79-c27d57434e3c/25-25580-1_Nebius%20Group%20N.V._6-K.pdf . GC beyond Polarnode, architect, Cx, site lender, opposition: undisclosed/none found.
## alibaba-zhangbei: Origin Alibaba 2015 $2.86B, opened Sep 2016, Zhangjiakou renewable demonstration zone State Council Jul 2015, four-party green-power trading 2017; builders **CSCEC Dacheng (phase2, topped out 14 Jul 2020), China Construction 8th Bureau (Miaotan North), China Construction 4th Bureau (10 halls, Apr 2025)** (reported/confirmed tracker from Chinese sources) https://arusgrid.com/project/cn-zjk-alibaba-zhangbei . MW not published (repo 500MW modeled — flag; 8,000 racks). Architect/Cx/lender/opposition undisclosed/none found; legal = PUE/green quotas, export-licence regime.
## huawei-guian: Origin Guizhou Big Data Pilot Zone 2014, Gui'an New Area, Huawei Cloud largest DC, unveiled Dec 2021, ~75ac European-style campus + archives cuboid, ~1M servers/170 countries claimed; substation builder Guizhou Power Transmission & Transformation Co May 2020, 1,521mu land; AI factory 13 companies Aug 2026 reported. https://arusgrid.com/project/cn-ga-huawei-cloud-guian ; https://www.e-flux.com/architecture/new-silk-roads/613041/small-and-close-or-big-and-far-away . GC/architect/Cx/lender/anchor priced: undisclosed; capacity not published (repo 300MW modeled — flag).

## Still undisclosed (finding, where looked)
- Cx agent by name: 31/33. Searched operator releases, GC/design firm project pages, permit filings, tracker vendor lists, Cx-firm self-publishing. Hyperscalers run proprietary Cx specs/in-house engineers (job postings) and do not name CxA firms per site.
- Architect of record: undisclosed for hyperion, prometheus, abilene, frontier (Kiewit design firm only), saline, dona-ana, port-washington, fairwater-ga, colossus, qts, humain, reliance, council-bluffs, hamina conversion.
- Lease rent $/kW: public only abilene phase1 filed rents (amount in filing, tracker-truncated — pull filing before use) and colossus compute $/month; all Stargate Oracle leases rent undisclosed.
- Lenders: balance-sheet campuses (Meta/Microsoft/Google/AWS legacy) have no site debt to find; SPV campuses disclose because bonds/loans marketed.
- Trade-package values: nowhere public except state building filings (frontier) and permit values (colossus2 $659.3M building).

## Recommended schema additions (for parent, not edited)
originator{name,announced,spv}, legal[]{type,body,docket,date,outcome}, anchor{tenant,mw,term,price,basis}, design{architect,engineer,gc,cx}, debt[]{lender,amount,pricing,maturity,basis}, plus mw_basis/inv_basis enums — 8 corrections above are basis errors, not typos.


---

## §E NJ-110 register enrichment (slice E)

# Slice E — NJ-110 register enrichment research

Date of research: 2026-12-27. Repo: `~/workspace/projects/ai-datacenter-atlas`, HEAD verified `722063f` ("Backfill: anchor/legal/cx fields for 33 campuses…; deep-research fields on 25 NJ-110 rows"), parent `c1f877c` (tiers). Read first: `njfacilities.js`, `TASKS.md`, `GAP_AUDIT.md`. **No repo files edited, nothing pushed.** (Pre-existing untracked `docs/` was present before this pass and untouched.)

## Coverage before / after

Register verified by parsing `njfacilities.js` 2026-12-27: 110 rows, asOf 2026-12-27, dcmap.us spine retrieved 2026-12-27. Status: Operational 85, Inactive 10, Planned 8, Under construction 4, Paused 3. MW disclosed 59/110. Companies 65. `additive:false` 19 rows. `matchKm` non-null 1/110. Tier: colo 38, colocation 32, wholesale 18, enterprise 8, other 5, hyperscale 4, neocloud 3, telecom 1, institutional 1. `srcTier` is uniformly `primary-register (dcmap.us)` on all 110 — not yet an evidence tier for builder/year/history.

| Field | Before (in repo) | This pass adds (defensible fills) | After if applied |
|---|---|---|---|
| Rows with deep-research fields | 25/110 | — (not edited) | 25/110 |
| Builder/developer/designer named | 25/110 | +31 rows | 56/110 |
| Established year (structured; building/DC-opening/operator-start, scope-labelled) | 0/110 | +34 rows | 34/110 |
| Operator history / ownership chain | 0/110 structured (implied in some deep notes) | +80 rows | 80/110 |
| Differentiated source tier (per field, §3) | 0/110 effectively | 84 rows tiered | 84/110 |
| Rows touched in this pass | — | **84 of 85 non-deep rows** | 1 untouched: 2659 Convergence Centers Hanover (sparse, §5) |
| Total field fills | — | **145** (31 builder + 34 established + 80 history) | — |

Counting rules (conservative): company founding year never counts as facility established year; landlord never counts as operator; duplicate/phase rows (CoreSite 2699/2700, Planet/Tellurian 2620) get history only or are flagged duplicate, not inflated; directory-only developer attribution (Metrobloks 2610) counts as builder at low confidence and is labelled as such. 34 touched rows remain sparse on builder+established (history only or nothing): 2717, 2695, 2699, 2700, 2705, 2660, 2675, 2703, 2661, 2658, 2718, 2710, 2627, 2632, 2631, 2712, 2679, 2664, 2657, 2622, 2714, 2678, 2621, 2639, 2641, 2704, 2623, 2668, 2617, 2648, 2665, 2655, 2642, 2649. **Undisclosed is a finding**, mostly enterprise/carrier security, private leases, tenant suites, withdrawn proposals.

Existing 25 deep rows (not re-researched): CoreWeave Kenilworth 2666/2667; CyrusOne Franklin 2637; DataOne Vineland 2614; Digital Realty 2652/2650/2653/2654/2706/2686/2687/2672/2673; Equinix 2669/2677/2696/2694/2689/2692/2693/2716; Iron Mountain Edison 2662; Nebius Vineland 2613/2615; QTS Piscataway 2645.

## 1. Headline misattribution / double-count findings

1. **Planet 2619 + Tellurian 2620 are the same operator/site** (Garden Networks 1994 → Tellurian 1998 → iTellus 2008 → Planet 2016), both `additive:true`. One facility, two name-eras.
2. **Chirisa 2646 (Planned 90 MW) + Digital Fortress 2643 (Operational 1.8 MW), both additive** — same Piscataway campus; 90 MW campus total likely includes existing building. Additive treatment double-counts.
3. **CoreSite Secaucus 2698/2699/2700** — three rows, identical coordinates, 27.5 MW additive + 12.5 + 15 non-additive. Physically NY2 (opened Dec 2013) + NY3 (launched Sep 2025). Not three buildings; 27.5 MW not corroborated by 2013/14 NY2 figures (18–21 MW) and NY3 MW undisclosed.
4. **Steadfast Edison 2663** — tenant inside Iron Mountain NJE-1, operator name stale since ColoHouse acquisition closed 2021-12-20; 10 MW additive risks double-count vs Iron Mountain 25.6 MW.
5. **OneNeck Franklin 2639** — partner access to Datapipe space (2011), not a separate facility; should be tenant/partner record, non-additive or removed from facility count. Rackspace 2640/2641 (ex-Datapipe) MW/address mapping conflicts (1.2 MW/178 Campus Dr vs register 2.7+2 MW; Cogent lists 200 Campus Dr).
6. **Steel Orca 2629 + Agile 2630** — successive operators at 865 Ridge Road (Steel Orca opened ~mid-2015, Chapter 7 Dec 2015; Agile opened Mar 2016, now not operating). Both Inactive+additive = one site, two eras.
7. **T-Mobile Parsippany 2660 MW 15.5 exactly equals Cologix NNJ3 site capacity** — possible capacity misattribution/duplicate; coordinates differ. Do not assign Cologix history to T-Mobile.
8. **165 Halsey Newark cluster** — Tishman building row 2676 (80 MW additive) contains DataBank 2675, Equinix, Lumen 2679, Verizon 2678 tenant suites. Building MW and tenant MW must not both be additive. Same pattern: LeFrak 2713 landlord vs DataVerge suite; Equinix NY11 vs Nasdaq 2670 (additive:false correct); QTS Piscataway vs Net2EZ 2644 (anchor tenant, bankrupt 2015 → Net Data Centers → Anexio 2017).
9. **Stale operator names**: Credit Suisse Clifton 2626 is DXC-owned since 2019 (Credit Suisse/UBS tenant); Plainsboro 2684 is UBS successor legacy, taxpayer-called obsolete (NJ Tax Court 2026-06-16); Core Services 2638 acquired by Syntax 2017; Csquare rows are Cyxtera→Centersquare→Csquare chain.
10. **Status semantics wrong on several rows**: American Tower 2611 Inactive = withdrawn 2026-06-09, never built, type hyperscale wrong for ~4 MW; Hexa 2616 Inactive = denied/banned + active $300M litigation; Mapletree Leonia 2718 Inactive vs directories Operating (lease non-renewal, vacancy unproven); Matrix Newark 2681 Paused = floated, no formal application; Prism ON3 2682 Planned = zoned/marketed, no application filed as of 2026-09-25; Stalwart 2609 Paused = marketing concept, township says no proposal received, ban adopted 2026-04-21; Treetop 2628 Paused = Greymark plan stripped of DC use 2026-11-05 + litigation; Unknown New Brunswick 2649 probably Jersey Avenue concept removed 2026-02-18 (identity probable, not proven); C I Host 2674 closed 2007; Hammer/Open Data Centers 2655 shut down 2020-04-30, dissolved 2020-12-30.
11. **QTS East Windsor 2635 Planned + 2636 Operational 70 MW** — 70 MW may be campus design/second-building capacity, not proven energised operating MW (older QTS copy: 22 MW planned). Do not count both as additive campuses.
12. **Missing-row flag**: GAP_AUDIT mentions Centersquare EWR3 Piscataway; no Csquare Piscataway row exists in NJ-110. Do not assign EWR3 history to another Piscataway row. Similarly 365 Bridgewater acquired Sep 2019 (Baxtel) fills a date gap; datacenter.fyi lists a second "NJ1 Bridgewater 20 MW" record that may be a duplicate of 2633 — verify before adding.
13. **Tier label caution**: `colo` vs `colocation` appears to encode MW-known vs MW-unknown in many rows, not a clean market tier. American Tower typed hyperscale/tiered colo; Hexa hyperscale with no MW; Metrobloks hyperscale on directory-reported planned MW only.

## 2. Entity-resolution rules

1. **Four entity levels, declared per row**: campus/site; building; data hall/suite; operator/tenant/landlord. No MW or history attaches until level is declared.
2. **History transfer requires address + operator + date window.** Same city/proximity insufficient; same coordinates insufficient in carrier hotels/campuses. Require street address or facility code plus operator/tenant relationship.
3. **Carrier-hotel rule**: building owner/manager row carries building history+capacity; tenant suite rows carry tenant history only, default `additive:false` for MW. (165 Halsey; 111 Town Square; NY11/Nasdaq; Iron Mountain/Steadfast; QTS/Net2EZ.)
4. **Campus-expansion rule**: existing building, expansion building, full-campus planned MW are different records; campus total never added to existing-building MW if it includes it. (CoreSite NY2/NY3; Chirisa PNJ; QTS East Windsor; NJFX AI hall 2702.)
5. **Rebrand ≠ new facility.** Preserve former names with date ranges. (Cyxtera→Centersquare→Csquare; Garden→Tellurian→Planet; CenturyLink→Lumen; ColoGuard→DataVerge; Net2EZ→Net Data Centers.)
6. **Acquisition changes operator/owner, not established year.** Record seller, buyer, close date, and what transferred: real estate, operating business, leasehold, or contracts. (Cervalis→CyrusOne leasehold, Russo retains property; Sungard split 11:11 recovery vs 365 colo; zColo→DataBank; Net Access→Cologix; Open Data Centers→Hammer→dissolved.)
7. **Separate fields**: builder (shell), fit-out contractor, designer/architect, developer, landlord, operator, anchor tenant, end user. (Russo landlord/11:11 operator; GI Partners landlord/BT tenant; Equinix operator/Nasdaq tenant; WRV owner/Sentinel developer/Bloomberg tenant; Prologis shell/Internap operation/Evocative operator.)
8. **Established year is four dates**: building built; DC conversion/opening; current-operator start; expansion opening. Never company founding. (165 Halsey built 1912, converted 1996; DataBank EWR2 built 1985, zColo by 2018–20, DataBank 2020; Planet building 1929, DC 1999, company 1994; BNY building 2001, DC 2003.)
9. **Additive rule**: one row per physical capacity pool may be additive. Tenant, historical-operator, marketing-campus-total, and phase records default non-additive unless proven disjoint. Successive operators at one site never both count. (Planet/Tellurian; Steel Orca/Agile; Steadfast/Iron Mountain; OneNeck/Rackspace.)
10. **Status vocabulary**: operating / under construction / approved / site marketed-zoned / floated concept / paused / denied / withdrawn / cancelled / closed / vacant / historical. "Inactive" must not hide withdrawn proposals or active litigation.
11. **Capacity-scope rule**: label MW as critical IT / total site / utility feed / substation / generator nameplate / customer-available / planned campus / modelled estimate. Never add unlike scopes. (CyrusOne Totowa 6 MW current operator vs 16 MW 2022 sheet/register; Cologix 15.5 total vs 10 customer-available; Sentinel 30 MW peak vs ~43 MW generator nameplate; 11:11 register 18 vs Russo 25 MW substation; LeFrak register 1 MW vs two 12 MW utility connections.)
12. **Conflict rule**: keep conflicting values side-by-side with source/date/scope; prefer primary operator/regulator/court/SEC for current fact, never erase the older figure that explains the register value, never average.

## 3. Source-tier scheme (per field, not per row)

- **Tier A — Primary/official**: operator release/spec sheet; SEC filing; court opinion; municipal planning record; NJDEP/BPU/DRBC; property-owner release.
- **Tier B — Contemporaneous trade/local**: DCD, Data Center Knowledge, NJBIZ, local news, Business Wire/PR Newswire.
- **Tier C — Curated secondary register**: Baxtel, SignalData, Compute Equity Atlas, dcmap, ElectricChoice, DC Market Insights. Identity/history leads; verify material facts vs A/B.
- **Tier D — Directory/marketing/modelled**: DatacenterMap listings, broker marketing, developer brochures, footprint-derived MW, SEO sites. Never sole support for builder, established year, operating status, or additive MW.
- **Undisclosed**: searched operator/regulator/court/municipal/trade, no reliable public source; record search date + likely reason.

Confidence: High = Tier A or two independent B; Medium = single B or corroborated C; Low = single C/D, directory-only, or identity probable-not-proven.

## 4. Row/cluster findings (builder / established / history)

Format: IDs — facts. [Tier, confidence; source, date]. Conflicts side-by-side.

### Csquare / Centersquare / Cyxtera — 2715 Jersey City, 2717 Weehawken, 2695 Secaucus
Chain: Cyxtera formed May 2017 from CenturyLink DCs + Medina Capital; Chapter 11 Jun 2023; Brookfield acquired substantially all assets ~$775M, closed Jan 2024; combined with Evoque (Brookfield, 2019, ex-AT&T) → Centersquare Apr 2024; later Csquare. Conflict: DCD 2026-03-26 says name changed Dec 2025 vs legal conversion to Csquare, Inc. 2026-06-15 + NYSE CSQR IPO Jul 2026 — treat Dec 2025 as brand, Jun 2026 as legal entity; do not collapse without S-1. Sites: Weehawken EWR2 45.7 MW; Secaucus EWR5 26.3 MW; Jersey City 2715 = EWR1, 210 Hudson St suites (1st/7th/8th floors), ex-Cyxtera NJ1 acquired in May 2017 CenturyLink transaction; building year 1930 (directory), 74,222 sq ft, 1.8 MW critical in one listing vs register 13.2 MW Inactive vs other registers Operating 26.4 MW (scope unverified, generator capacity previously mislabelled as IT) — status/MW conflict unresolved. Builder undisclosed all three; established site years undisclosed except EWR1 building 1930. [B/C, Medium-High chain, Low site MW/status]
Sources: Business Wire 2024-04-02 https://www.businesswire.com/news/home/20240402208146/en/EVOQUE-CYXTERA-Is-Now-Centersquare/ ; DCD 2026-03-26 https://www.datacenterdynamics.com/en/analysis/a-sticky-business-csquare-ceo-spencer-mullee-on-the-colo-firms-future-plans/ ; Baxtel EWR1 (accessed 2026-12-27) https://baxtel.com/data-center/centersquare-jersey-city-ewr1 ; Compute Atlas (source 2026-07-18) https://trackdatacenters.io/?state=NJ&page=7 ; secondary history https://sentrixhub.com/cyxtera-rebrand-centersquare-csquare/

### CoreSite Secaucus — 2698, 2699, 2700
NY2/NY3 campus, 2 Emerson Lane. CoreSite founded 2001 as CRG West (Carlyle), rebranded 2009, IPO 2010; now American Tower-owned per secondary inventory (verify primary before High). NY2: purchase/redevelopment announced 2013-01-18; bought 280,000 sq ft building/10 acres Feb 2013; $65M acquisition+powered-shell+initial 65,000 sq ft; opened 2013-12-02, grand opening Mar 2014 (directories saying 2014 preserved as conflict; primary release supports Dec 2013); designer NORR, adaptive reuse of two-story warehouse, 2013; full-build critical 18 MW originally, up to 21 MW in 2014 marketing. NY3: adjacent >138,000 sq ft, completion/launch 2025-09-25, MW undisclosed. Three register rows ≠ three buildings (§1.3). [A/B, High NY2 dates, Medium ownership]
Sources: CoreSite PR 2013-01-18 https://assets-global.website-files.com/5d95bce2cfbd82fc0aa712b1/62a936df8745872c0ecc37d2_pdf.pdf ; EDN 2013-12-09 https://www.edn.com/coresites-new-data-center-opens-in-secaucus-new-jersey/ ; NORR https://norr.com/projects/coresite-ny2-data-center/ ; Baxtel https://baxtel.com/data-center/coresite-ny2

### QTS East Windsor 2635/2636; Jersey City 2709
East Windsor: former McGraw-Hill, 159 Princeton-Hightstown Rd; QTS acquired 2014 (sale completion 2014-06-30 one source); building ~553,930–560,000 sq ft; QTS page 2026-05-21: 70 MW+ critical, on-site substation, one more DC planned; older copy 22 MW planned. Nov 2024 topping-out, phase 1 operating Feb 2025/complete Apr 2025. Second building ~272,000 sq ft, application PB25-006, planning process through 2026 (postponement vs approval reports conflict), Resolution 2026-15 referenced 2026-11-20; township 18-month moratorium to 2027-12-31 (Ord. 2026-06). 70 MW scope unproven (§1.11). Jersey City: 95 Christopher Columbus Dr, former NTT; SEC exhibit: NTT Data USA LLC formed 2000-04-03, QTS Holding purchase agreement 2006-10-20, renamed Quality Technology Services Jersey City LLC 2006-11-01; 2016: 32,000 sq ft, 95% full. QTS founded 2003, IPO 2013, Blackstone acquisition closed 2021-08-31 ~$10B incl. debt. Builder undisclosed both. [A SEC/B/C, High JC chain, Medium EW capacity]
Sources: SEC exhibit (agreement 2009-10-23) https://www.sec.gov/Archives/edgar/data/1631778/000114420415005149/v399489_ex3-8.htm ; DCK 2016-06-06 https://www.datacenterknowledge.com/operations-and-management/qts-buys-dupont-fabros-tech-s-new-jersey-data-center ; SignalData https://signaldata.org/nj/data-centers/mercer/ ; Hook Lab updated 2026-12-26 https://www.thehooklab.io/tracker/qts-east-windsor ; Baxtel https://baxtel.com/data-center/qts-jersey-city

### CyrusOne Totowa — 2671
NYM2, 50 Madison Rd. Russo Development built 2009 for Cervalis (long-term lease); CyrusOne acquired Cervalis, announced 2015-04-28, closed 2015-07-01, ~$400M portfolio; Russo still owns property, CyrusOne leasehold (Baxtel). Second Totowa building = work-area recovery, not Commerce Rd facility in 2015 10-K. CyrusOne taken private Mar 2022 KKR/GIP ~$15B incl. debt. MW conflict: current CyrusOne page 6 MW total IT (200,000 sq ft campus, 50,000 colo) vs 2022 facility sheet/register 16 MW — preserve both. Misattribution warning: DatacenterMap "previously Sentinel, sold Feb 2017" confuses Totowa with Sentinel Somerset sale; Baxtel/SEC chain = Cervalis. [A/B/C, High]
Sources: CyrusOne https://www.cyrusone.com/data-centers/north-america/totowa-nj-nym2 ; Baxtel https://baxtel.com/data-center/cyrusone-totowa ; BuildAll https://www.buildall.com/projects/totowa-cyrusone-nym2-madison-road-passaic-nj/ ; SignalData https://signaldata.org/nj/data-centers/passaic/

### NYSE Mahwah — 2683
Address conflict 1600 MacArthur Blvd (Traders Magazine 2010) vs 1700 (later secondary; also 2026 listing) — verify parcel. Commissioned NYSE Euronext 2008; opened Aug 2010 (one source 2010-08-27); 400,000 sq ft, 28 acres; Tier IV-guided, Syska Hennessy engineer (secondary). Cost scope conflict: Mahwah alone $250M vs Mahwah+Basildon $500M several sources / $600M Traders. Operator chain beyond NYSE Euronext→ICE era not sourced this pass — leave at NYSE. [B/C, Medium-High]
Sources: Traders Magazine May 2010 https://www.tradersmagazine.com/departments/technology/flashback-friday-a-buttonwood-tree-grows-in-mahwah/ ; DCD https://www.datacenterdynamics.com/en/news/nyse-euronexts-strategy-to-fill-its-liquidity-centers/ ; Federal Register 2010-08-20 https://www.federalregister.gov/documents/full_text/text/2010/08/20/2010-20681.txt

### 11:11 Systems Carlstadt — 2708; 365 Data Centers — 2633, 2705
11:11: 777 Central Blvd; builder/landlord Russo; purpose-built Comdisco DR; lease signed 1999, term from Oct 2000; ~300,000–326,000 sq ft (Russo 300,000 SF, 25 MW substation, 12 acres); chain Comdisco→SunGard Availability→Chapter 11 Apr 2022→11:11 acquired recovery/cloud Nov 2022 (11:11 assembled 2022: iland, Green Cloud, Sungard; Tiger Infrastructure-backed). Register 18 MW vs 25 MW substation — unlike scopes. Not 365 Carlstadt (410 Commerce) nor Russo 600 Commerce. 365: founded 2017 current business (2002/365 Main = predecessor lineage conflict); Stonecourt majority Oct 2020; Atlantic Metro Nov 2020; Sungard colo 2022; Feb 2026 Buffalo/Nashville/Tampa sold to HyscaleIX (Novacap/H5), NJ not included. Bridgewater 999 Frontier: ex-NYI-NJ, NYI bought 40,000 sq ft former ADP DC Oct 2009, renovated 7 months; 365 acquired NYI-NJ Sep 2019 (Baxtel, new this pass); 2.3 MW register vs 1.25 MW datacenter.fyi conflict. Carlstadt 410 Commerce: ex-Sungard colo, acquired 2022 in 8-facility Sungard colo deal; 18 MW. Builders undisclosed. [B/C, Medium-High]
Sources: Baxtel https://baxtel.com/data-center/11-11-systems-carlstadt ; Russo https://russodevelopment.com/property/777-central-boulevard/ ; DatacenterMap https://www.datacentermap.com/usa/new-jersey/carlstadt/sungard-777-central/ ; Lightwave 2020-10-06 https://www.lightwaveonline.com/business/mergers-acquisitions/article/14184746/stonecourt-capital-buys-365-data-centers ; Baxtel 365 Bridgewater (year built 2009) https://baxtel.com/data-center/365-bridgewater-nj ; NJBIZ https://njbiz.com/dated-space-but-demand-high/

### Cologix 2656/2647; T-Mobile Parsippany 2660
Cologix operational Dec 2010, Stonepeak majority (secondary); entered NJ acquiring Net Access Oct 2015 (3 DCs + 1 DR, ~700 customers). NNJ3 Parsippany 200 Webro Rd: Net Access Parsippany II opened Jan 2011 ~50,000 sq ft; +70,000 sq ft Mar 2015 (~120,000 total); renamed NNJ3; property bought Oct 2016; 15.5 MW site capacity vs 10 MW customer-available (Parsippany Daily, Aug 2026) — preserve scopes. Hanover row likely NNJ2, 9 Wing Dr Cedar Knolls, 50,000 sq ft via Net Access; register 2.493 MW unverified vs secondary ~5 MW. Naming conflict: NNJ3 = Parsippany II (Baxtel/DCD) vs Parsippany I (one secondary); NNJ1 1719 Route 10 E built 2010 may no longer be listed. T-Mobile 2660: §1.7, sparse, no history assigned. [B/C, Medium-High]
Sources: Baxtel https://baxtel.com/data-center/cologix-parsippany-nnj3 ; DCD Oct 2015 https://www.datacenterdynamics.com/en/news/denver-based-cologix-acquires-nj-data-centers/ ; SignalData https://signaldata.org/nj/data-centers/projects/cologix-parsippany-webro/

### DataBank — 2651 Piscataway, 2675 Newark
Founded 2005 Dallas; DigitalBridge predecessor acquired 2016/17 (announcement vs completion varies); Zayo zColo acquired Dec 2020 brought NJ sites. EWR2 Piscataway 25 Corporate Place S: building built 1985, 3 MW, 22,590 sq ft raised floor, ex-zColo (plans late 2018); GTJ REIT portfolio 2015; DataBank bought building from GTJ $16M, agreement Jan 2025, announced 2025-05-01; tenant NJIT Wulver HPC. EWR1 Newark Suite 500, 165 Halsey: ex-zColo, ~34,360 sq ft, ~90 carriers; MW register 1.7 vs 0.8 / ~2 listings; tenant suite, additive:false correct vs building row. [A/B, High]
Sources: DataBank PR 2025-05-01 https://www.databank.com/resources/press-releases/databank-acquires-building-housing-ewr2-data-center-in-new-jersey/ ; DCD May 2025 https://www.datacenterdynamics.com/en/news/databank-acquires-leased-data-center-in-new-jersey/ ; Baxtel https://baxtel.com/data-center/databank-piscataway-ewr2

### NJFX Wall 2701/2702; Verizon Wall 2703; Apollo Wall 2688
NJFX founded Gil Santaliz, Tata founding partner; meet-me room inside Tata CLS operating Sep 2015; 64,000 sq ft Tier III adjacent announced Sep 2015, design Bala Consulting (secondary), site designer Frank Farrugia (NJFX); launched Sep 2016, Phase III Jan 2017; 64,800 sq ft, 10 MW design; Dec 2025 announced 10 MW AI hall (8 MW usable IT, "Project Cool Water"), complete end-2026. 2701 Operational 9 MW + 2702 Planned 10 MW = campus + expansion, not two campuses. Verizon Wall: carrier/CLS presence, standalone identity unverified — no NJFX history transferred. Apollo 2688 is **not Apollo Global**: Apollo transatlantic cable, Manasquan/Wall CLS, ready for service Feb 2003, built/owned/operated by Apollo Submarine Cable System Ltd (Cable & Wireless Worldwide + Alcatel-Lucent JV), now Vodafone; NJ landing Wall Township/Manasquan. [A/B/C, High NJFX/Apollo identity, Low Verizon Wall]
Sources: NJFX 2016-09-13 https://njfx.net/from-the-ground-up-njfx-completes-data-center-construction/ ; NJFX newsroom https://njfx.net/category/newsroom/page/14/ ; Submarine Networks https://www.submarinenetworks.com/en/component/tags/tag/trans-atlantic ; MyTownView updated 2026-11-30 https://mytownview.com/new-jersey/monmouth/wall/infrastructure/datacenters

### Chirisa / Digital Fortress Piscataway — 2646, 2643
201/201B Centennial Ave; former Equinix NY12 (secondary); Chirisa acquired from Equinix 2019, Digital Fortress operated existing ~96,559 sq ft building from 2019; capacity register 1.8 MW vs narrative just over 4 MW. Chirisa Technology Parks established late 2022; Jan 2024 CTP took over from sister Digital Fortress, announced 25 MW build-out starting 12 MW; later marketing 20 acres PNJ-01/PNJ-02, 90 MW by mid-2026, PNJ-02 2027; Nov 2025 non-condemnation redevelopment designation. §1.2 double-count. [B/C, Medium-High]
Sources: Chirisa https://chirisa.com/history ; DCD Jan 2024 https://www.datacenterdynamics.com/en/news/chirisa-acquires-two-data-centers-in-washington-and-new-jersey-expands-existing-sites-in-virginia-and-illinois ; PR Newswire Jan 2024 https://www.prnewswire.com/news-releases/chirisa-technology-parks-announces-at-ptc-major-150mw-expansion-initiatives-across-the-usa-focused-on-hyperscale-and-ai-workloads-302042230.html ; Baxtel https://baxtel.com/data-center/chirisa-piscataway

### Planned/proposal sparse set — Metrobloks 2610, Stalwart 2609, Prism 2682, Matrix 2681, American Tower 2611, Bell Works 2680, Hexa 2616, Treetop 2628, Unknown NB 2649, PSE&G 2642
Metrobloks PHL-MB01, 285 Swedesboro Rd Gibbstown: directory listings only; no municipal approval/company release found by registry as of 2026-10-26; two buildings, build-status listings disagree; 100 MW third-party-reported, not operator/permit-established; company raised $5.2M seed Jun 2024 (Current Equity/Serena). Builder = Metrobloks by directory attribution only, Tier D/Low. Stalwart Earth Station 76, Route 130 Logan: brochure 560,000 sq ft, 100–150 MW (DRBC presentation 2026-04-17), register 150; township: no proposal received/no contact; ban adopted 2026-04-21; promoter removed project from website by Apr 2026; affiliate holds warehouse approvals, Cushman markets warehouses. Marketing concept. Prism ON3 275 Kingsland Nutley (ex-Roche): Prism bought campus 2016, 11-acre build-to-suit parcel ~150,000 sq ft, 65 MW from signage/marketing; Jul 2025 approvals allow DC use; 2026-09-25 commissioners: no application filed. Matrix RiverPark, 2 City Dock Newark: floated 20 MW/150,000 sq ft, Oct 2026 no formal application; Newark 12-month moratorium 2026. American Tower 114 Mantua Rd East Greenwich: ~16–17,000 sq ft, ~4 MW, board appearance 2026-04-21, ban May/Jun 2026, **withdrawn 2026-06-09**. Bell Works 101 Crawfords Corner Holmdel: Inspired by Somerset (Ralph Zucker), redevelopment plan 2012–13 permits DC; application 2026-07-24, 108,000 sq ft, 40 MW; design rendering C.I. Design (lead only); ban introduced 2026-07-21/adopted 2026-08-11, time-of-application likely governs; review pending Dec 2026. Hexa 3043 S Black Horse Pike Monroe: warehouse approvals Jan 2026, DC use added 2025, amended application Apr 2026 ~1M sq ft; 2026-04-22 township stripped DC use + township ban; incomplete/denied May 2026 (label varies); sued 2026-06-05 $300M+, federal court Jul 2026, dismissal pending Dec 2026; Pinelands appeal pending Sep 2026. Treetop Greymark 1200 Route 22 Bridgewater: 27.89 acres, redevelopment plan Apr 2025 allowed DC; Aug 2026 colo considered, no application; Sep 3 2026 standards ordinance; developer sued Oct 5 2026; **Nov 5 2026 Ordinance 26-21 removed DC as permitted use**; mayor vowed no shovel. Unknown NB 2649: probable match Jersey-Sandford/100 Jersey Ave — 27,000 sq ft concept in 22-acre redevelopment area, parcels Amzak Capital (deed-in-lieu Sep 2025), council removed DC use 5-0 **2026-02-18**, Sep 2026 site plan 660 apartments+park, no DC; no standalone application/power disclosed; one dossier mislabels operator PSE&G — do not merge with 2642. Identity Low-Medium. PSE&G Bridgewater 2642: "Utility Control Center / Delivery Emergency Response Center" planned/operating listings only; builder/year/history undisclosed, Tier D. [A municipal/B/C, High on votes/withdrawal, Low Metrobloks/PSE&G]
Sources: https://suedatacenters.org/data-centers/metrobloks-phl-mb01-gibbstown-nj (updated 2026-10-26) ; https://signaldata.org/nj/data-centers/gloucester/ ; https://www.nj.gov/drbc/library/documents/Pindar_DataCenters_NJWSAC041726.pdf (2026-04-17) ; https://signaldata.org/nj/data-centers/projects/prism-on3-nutley/ ; https://ballot.dcmap.us/county/34013 ; https://www.scottkompa.com/blog/data-center-east-greenwich-nj/ ; https://bell.works/lp/holmdel-data-center-faq/ (Aug 2026) ; https://aigridwatch.com/projects/hexa-monroe-township-nj ; https://www.nj.gov/pinelands/infor/online/Sept_2026_Mgt_Rpt_FINAL.pdf ; https://signaldata.org/nj/data-centers/somerset/ ; https://ballot.dcmap.us/county/34035 ; Bridgewater minutes 2025-04-24 https://bridgewaternj.gov/government/meeting-documents/2025-mayor-council-meeting-documents/2025-minutes-mayor-council/621-04-24-2025-township-council-meeting-minutes/file ; https://signaldata.org/nj/data-centers/projects/new-brunswick-jersey-sandford/ (updated 2026-11-11) ; https://baxtel.com/data-center/amzak-capital-management-100-jersey-avenue

### Sentinel South Brunswick — 2625 (+ historical Somerset chain)
PN-DC1, 4405 US Route 1, former Princeton Nurseries, ~143 acres in ~160–162 acre area; Princeton University sold to WRV entities Jan 2024 ($21.7M South Brunswick portion / ~272 acres total reports vary); WRV JV = Woodmont + Russo + Vision; Sentinel developer/operator, part of partnership; tenant Bloomberg LP confirmed Oct 2026; ~341,000 sq ft; Planning Board approved May 2025; UC 2026, completion expected end-2026 (contractor); NJDEP draft air permit 12×3,620 kW diesel, comment closed 2026-11-09, no final decision by 2026-11-23. MW conflict: Bloomberg peak 30 MW not AI/hyperscale (register 30) vs Sierra Club speaker ~70 MW vs generator nameplate ~43 MW. Historical: Sentinel founded 2001; sold Somerset (800 Cottontail, now CyrusOne NYM1 deep 2637) + Durham to CyrusOne, announced Jan 2017, closed 2017-02-28, ~$490–492.3M, 160,000+ sq ft, ~21 MW combined; retained Memphis/Rockland. Never assign Sentinel history to Totowa. [A SEC/B/C, High]
Sources: SEC 8-K 2017-03-02 https://www.sec.gov/Archives/edgar/data/1553023/000155302317000068/form8k030217.htm ; Kelso 2017-03-01 https://www.kelso.com/news/kelso-fund-viii-exits-investment-sentinel-data-centers-sentinel-data-centers-completes-sale ; https://signaldata.org/nj/data-centers/projects/princeton-nurseries-south-brunswick/ ; GridWatch retrieved 2026-12-26 https://aigridwatch.com/projects/sentinel-south-brunswick-nj

### Evocative 2697; H5 2690; Continent 8 2661/2658
Evocative EWR1 Secaucus: Prologis built shell 2012; Internap opened NYJ004 Jan 2014; Evocative acquired 2022 in 9 INAP DCs, closed 2022-09-28; 10 MW site power expandable 20; Evocative founded 2017, VPLS 2019, re-consolidated brand 2022. H5 200/200B Meadowlands Pkwy: FiberMedia opened May 2010 in ex-TD Ameritrade/TD Bank space, expanded 2012 with 5 MW feed; FiberMedia+Bay Area Internet → vXchnge Jan 2014; H5 acquired 7 vXchnge sites — date conflict Jan 2021 vs Business Wire 2022-01-31 vs Baxtel 2022; H5 founding 2010/11/12/13 all in secondary sources, do not use; register 2.5 MW vs 4 MW vs 5 MW feed scopes. Continent 8: NJ iGaming 2013, first Atlantic City 2014 in casino, Ocean Resort 2018, Convention Center purpose-built opened Jun 2019, sold out 3 months, stage-3 modular (CRDA Feb 2022, built Phoenix) opened 2023-04-18, ~15,000 sq ft/~120 racks. Two register rows likely Convention Center + Ocean/casino but row-to-site mapping unproven — established year not assigned to either row. [B/C, Medium-High, Low row mapping]
Sources: https://baxtel.com/data-center/evocative-secaucus-ewr1 ; Business Wire 2022-09-13 https://www.businesswire.com/news/home/20220913005488/en/We-Are-Evocative-Company-Consolidates-Brands-to-One ; https://baxtel.com/data-center/h5-secaucus ; Continent 8 Apr 2023 https://www.continent8.com/continent-8-technologies-cuts-the-ribbon-on-stage-three-expansion-of-atlantic-city-data-center/ ; https://baxtel.com/data-center/continent-8-atlantic-city-convention-center

### Tishman/165 Halsey 2676; Mapletree 2718; Russo 2707; LeFrak 2713
165 Halsey: Bamberger's store, construction 1911-02-18, opened 1912-10-15, expansions 1922/1929, 14 stories/1.2M sq ft, architect Jarvis Hunt; Macy's closed 1992, vacant to 1996; Samuel Jemal group bought 1996, converted to carrier hotel; Tishman = development adviser/leasing/manager, not necessarily owner (owner Market Halsey Urban Renewal, 2024 interview); conversion: Tishman Construction CM, Jaros Baum & Bolles MEP, Aschettino structural, Rosenbaum architect; first meet-me room 2000, colo 360,000+ sq ft. Mapletree 2 Christie Heights Leonia: 67,000 sq ft, Carter Validus sold 14-property portfolio to Mapletree/MIT JV $750M Dec 2017, vehicle Mapletree Redwood (MIT 40%); Ensono listed same address; lease non-renewal FY2022/23; current operator unpublished; Inactive vs Operating conflict. Russo Carlstadt 2707 likely 600 Commerce: purpose-built 2008 for JPMorgan Chase, Russo owner/builder, upgraded, leased whole building to undisclosed tenant 2026 via Cresa; Russo founded 1969 (secondary); landlord row vs 11:11 tenant row count risk. LeFrak 111 Town Square/Pavonia: opened 1988, LeFrak+Simon/Glimcher Newport, 15-story ~500,000 sq ft, ~100,000 sq ft DC floor marketed 2014, two 12 MW connections vs register 1 MW scope unknown; Suite 705 chain Cinedigm→vXchnge→ColoGuard 2016→DataVerge 2020; LeFrak landlord/manager. [A/B/C, High 165 Halsey, Medium others]
Sources: https://www.165halsey.com/history/ ; Telecom Ramblings Feb 2016 https://www.telecomramblings.com/2016/02/industry-spotlight-tishmans-joe-simone-on-165-halsey-street/ ; Jul 2024 https://www.telecomramblings.com/2024/07/industry-spotlight-james-fitzgerald-on-165-halsey-street/ ; Connect CRE 2017-12-21 https://www.connectcre.com/stories/mapletree-picks-14-property-data-center-portfolio-750m/ ; https://baxtel.com/data-center/russo-development-carlstadt ; DCK 2014-09-03 https://www.datacenterknowledge.com/deals/partners-pushing-data-center-space-at-large-jersey-carrier-hotel ; https://baxtel.com/data-center/dataverge-111-town-square-place

### Carrier/enterprise sparse sets — Cogent 2612/2710/2627/2632; Lumen 2631/2712/2679; Verizon 2703/2664/2657/2622/2714/2678; BT 2685; Nasdaq 2670
Cogent founded 1999 Dave Schaeffer; bought Sprint wireline from T-Mobile $1, announced Sep 2022, closed 2023-05-01, incl. switch sites converted to colo. Pennsauken 4101 Maple Ave ex-Sprint, building year 2005 (Baxtel), listed early 2024, 39,601 sq ft/2.3 MW. Hackensack 280 State St; Jefferson/Sparta 500 Weldon Rd; Hardyston/Franklin 254 Route 23 (Cogent lists Franklin) — site builder/year undisclosed. Caution: Cogent sold 3 DCs to I Squared/Saragon Nov 2026 + 10 facilities closing 2026-06-29, NJ sites unnamed in snippets — verify current operator before asserting. Lumen chain: Level 3 acquired Global Crossing 2011/TW Telecom 2014; CenturyLink acquired Level 3 Nov 2017; rebranded Lumen Sep 2020. Newark Suite 625 165 Halsey leased; Baxtel "year built 2013" cannot be building year — suite fit-out or error, flagged. South Brunswick/Monmouth Junction 4260 US Route 1 N, 35,734 sq ft building/1,412 colo, ex-Level 3. Jersey City 1 Evertrust Plaza (PeeringDB-derived), register 3 MW, builder/year unverified. Verizon formed 2000-06-30 Bell Atlantic/GTE; MCI 2006; Terremark Apr 2011 ~$1.4B; sold 29 buildings/24 sites to Equinix $3.6B announced Dec 2016 completed 2017 — any pre-2017 Verizon colo row must be checked for Equinix transfer. NJ identities: Branchburg Industrial Pkwy NEC; Freehold near Interlaken Ct; Newark 165 Halsey 5th floor; Wall CLS presence; New Brunswick/Jersey City specifics unverified. Facility builder/year undisclosed — carrier presence ≠ standalone campus. BT Nutley 492 River Rd: 130,000 sq ft, renovated as DC 2000, updated 2009, ex-Thomson Reuters occupancy, BT Americas sole tenant/Radianz core, Reckson/SL Green owner to 2017, GI Partners acquired 2018-02-21; later inventory "CBTS" operator label unverified. Nasdaq Carteret: primary DC inside Equinix NY11 1400 Federal Blvd, building built 2000, Equinix acquired from Verizon 2016/17 (announcement vs completion varies); secondary "originally CyrusOne" conflicts with DCD/Baxtel Verizon→Equinix, likely misattribution; expansion announced Dec 2021, groundbreaking 2022-05-03, NY11-4 expected 2024, SEC: expansion not distinct facility; additive:false correct; builder undisclosed. [A/B/C, High corporate chains, Low site specifics]
Sources: DCD https://www.datacenterdynamics.com/en/analysis/cogents-colo-journey-dave-schaeffer-on-the-companys-new-data-center-ambitions/ ; https://baxtel.com/data-center/cogent-pennsauken ; https://www.cogentco.com/en/network/cogent-data-centers ; https://baxtel.com/data-center/lumen-newark ; NJ BPU 2017-08-23 https://nj.gov/bpu/pdf/boardorders/2017/20170823/8-23-17-4A.pdf ; Verizon history https://www.verizon.com/about/sites/default/files/Verizon_History_0916.pdf ; CRN 2016-12-06 https://www.crn.com/news/networking/300083038/verizon-gets-out-of-data-center-business-sells-latin-north-american-assets-to-equinix-for-3-6b ; GI Partners 2018-02-21 https://www.gipartners.com/news/gi-partners-announces-acquisition-of-492-river-road-in-nutley-new-jersey ; Equinix blog 2022-05-06 https://blog.equinix.com/blog/2022/05/06/equinix-nasdaq-and-amazon-web-services-build-the-capital-markets-infrastructure-of-the-future/ ; Nasdaq SEC SR-BX-2024-024 https://listingcenter.nasdaq.com/assets/rulebook/bx/filings/SR-BX-2024-024.pdf

### Small colo / legacy — Blue Hill 2621, Core Services 2638, OneNeck/Rackspace 2639–2641, InterServer 2691, Steadfast 2663, Net2EZ 2644, Garden State 2711, Whitelabel 2704, C I Host 2674, Hammer 2655
Blue Hill founded 1994 Pearl River; Branchburg 3434 Route 22, lease renewal 2023-04-05 7,642 sq ft in 42,653 sq ft property (sold $6.4M 2020); BPO bought stock Oct 2007; XyberNET acquired Jun 2016 (PitchBook); PitchBook "acquired by IT Service Alliance 2026-10-14" single-source, verify. Facility year/builder undisclosed. Core Services founded 1990; bought 50,000 sq ft 130 Belmont Dr Somerset ex-Wall Street bank DR center; opened Feb 2010, live Dec 2010; Syntax acquired 2017-04-20 (Novacap-financed) — current name likely Syntax, facility status unverified. Datapipe founded 1998 Jersey City; Somerset DC by 2009–10; OneNeck partner access Apr 2011, TDS acquired OneNeck $95M Jun/Jul 2011; Rackspace acquired Datapipe announced 2017-09-11/completed 2017-11-17; NYC1/NYC2 Campus Dr mapping conflicts (§1.5); Rackspace Belmont NYC2 = 125 Belmont Dr (Compute Atlas). InterServer founded Apr 1999; Clifton→Secaucus Jun 2003 (Allegiance Telecom DC), second DC 2005, built own 2006 vs Baxtel TEB2 launched Mar 2007 conflict preserved; 110 Meadowlands Pkwy; QuadraNet tenant/reseller 2017–2025 collapse, not owner change. Steadfast founded 1998; Edison space opened 2014-05-28 inside Iron Mountain; ColoHouse closed 2021-12-20 incl. Edison; Hivelocity brand move 2025 secondary, verify. Net2EZ Piscataway EWR1: anchor tenant in DuPont Fabros NJ1 (now QTS, 101 Possumtown), opened/announced 2011-06-10, 2.275 MW leased critical 2010 (dcmap), Green House Data housed with Net2EZ 2012; renamed Net Data Centers 2014 (one source) / bankruptcy early 2015 + rename (DCK) — preserve both; Anexio acquired assets Nov 2016 (DCK) / Aug 2017 leaseholds 13 US DCs (DCD), reduced NJ+NoVA deployment 2 MW. Register Operational status stale. Garden State Backup/Carroll-Net: founded 1994, family-owned Jim/Nora Carroll, 905 Main St Hackensack + Weehawken; "built first proper data center in Hackensack after outgrowing Bogota" (company history, year undisclosed); builder = self, established year undisclosed (1994 = company). Whitelabel Hackensack 150 Atlantic: founded 2015, ~18,000 sq ft, VorTech acquired 2018-04-11 secondary; register 4 MW uncorroborated. C I Host Newark CDC-04: announced Dec 2004, opened Jul/Sep 2005 (10,000 sq ft, half-mile Rutgers), **closed 2007**; Chicago closed 2008; shared hosting sold X7 Mar 2009. Hammer/Open Data Centers Piscataway: Hammer Fiber Optics acquired Open Data Centers + 1stPoint closed 2018-11-01; **operations discontinued 2020-04-30, ceased 2020-05-01, LLC dissolved 2020-12-30** (SEC 10-K); parent renamed Hammer Technology Holdings 2021-10-19. Inactive correct, dates now fillable. [A SEC/B/C, High Hammer/Net2EZ chain, Medium small-colo]
Sources: SEC 8-K 2007-10-10 https://www.sec.gov/Archives/edgar/data/1015920/000101968707003502/bpo_8k.htm ; ROI-NJ 2023-04-05 https://www.roi-nj.com/2023/04/05/real_estate_development/cushman-wakefield-arranges-7642-sq-ft-lease-renewal-for-blue-hill-data-services-in-branchburg/ ; DCK 2010-02-23 https://www.datacenterknowledge.com/business/core-services-opens-nj-data-center ; HostSearch 2011-04-21 https://www.HostSearch.com/news/oneneck-it-services-partners-with-web-hosting-provider-datapipe-to-add-new-jersey-data-center.asp ; SiliconANGLE 2017-09-11 https://siliconangle.com/2017/09/11/rackspace-acquire-rival-datapipe-biggest-deal-date/ ; HostSearch Dec 2006 https://www.hostsearch.com/interview/interserver-interview-december-2006.asp ; https://baxtel.com/data-center/interserver-secaucus-teb2 ; PRWeb 2014-05-28 http://www.prweb.com/releases/steadfast_opens_new_data_center_in_edison_new_jersey/prweb11889103.htm ; DCK 2012-12-13 https://www.datacenterknowledge.com/sustainability/green-house-data-expands-to-new-jersey ; DCK https://www.datacenterknowledge.com/business/why-dupont-fabros-is-getting-out-of-new-jersey ; dcmap Middlesex https://dcmap.us/counties/middlesex-county-nj/ ; https://www.gardenstatebackup.com/ ; WHTop 2005-09-07 https://www.whtop.com/news/5474-c-i-host-opens-new-jersey-data-center ; SEC 10-K FY2021 https://www.sec.gov/Archives/edgar/data/1539680/000106299321009979/form10k.htm

### Institutional / enterprise — Princeton 2624, Planet/Tellurian 2619/2620, Goldman 2623/2668, Credit Suisse 2626/2684, Comcast 2618/2617, BNY 2634, Barclays 2648/2665, Steel Orca/Agile 2629/2630
Princeton HPCRC Forrestal 151 Forrestal Rd Plainsboro: announced Jan 2010, opened 2011-11-30, 47,000 sq ft total/~12,000 DC (Facilities ~40,000), TIGRESS + admin; Gensler credit secondary unverified; MW/builder undisclosed. Planet Newton 4 Park Place: §1.1; building 1929 fire-proof records, renewed 2009; DC opened 1999; medical hosting sold Dell Perot 2008. Goldman Carteret 1300 Federal (dcmap) across from NY11, dark-pool building by 2009 (Lewis/Vanity Fair-derived); Bridgewater 755 US 202, 276,729 sq ft, modelled 55–120 MW — modelled, do not fill MW unlabelled; both additive:false with MW null, reason unclear; builder/year undisclosed by design. Credit Suisse Clifton 201 Main Ave: 285,000 sq ft, opened 2011 (DCD) vs 2009 (politics inventory) conflict; DXC 13+yr managed colo + acquired DC 2019; register 7.5 MW uncorroborated. Plainsboro 700 College Rd E: Princeton University land, UBS tenant taxpayer, NJ Tax Court 2026-06-16 "obsolete… Reagan/Bush era… to be shuttered"; Forest Electric installed DC/infrastructure for CS First Boston (undated) = installer, not builder; closure date undisclosed. Comcast Moorestown 650 Centerton: 74,240 sq ft/5.1 acres built 2001, Comcast bought Jun 2001 (Baxtel), first-floor DC + Cybersecurity Ops; sale-leaseback marketed late 2023, 12-month leaseback → status uncertain after ~Nov 2024; modelled 12.81 MW not operator-disclosed. Comcast Clinton 92 W Main ex-TD Bank: 2,170 sq ft, vacant 8–10 yrs, building c.1975, conversion approved 2025, two generators, unmanned; Planned correct. BNY Somerset 636 Pierce St Franklin: building built 2001 powered shell, renovated 2003, BNY DC since 2003; Digital Realty bought Dec 2013, contributed to Prudential JV 2014 — landlord ≠ operator; do not confuse closed Florham Park 19 Vreeland. Barclays Piscataway 2648 + Cranford 2665: mapped buildings exist (OSM/Compute Atlas, Cranford FRS point), builder/year/history undisclosed — sparse finding, Tier D only. Steel Orca/Agile 865 Ridge Rd ex-Pfizer/Wyeth: Steel Orca $650M/300,000 sq ft planned 2014, phase 1 expected Apr 2015, opened ~mid-2015, Chapter 7 Dec 2015; Agile opened 8,000 sq ft Mar 2016, marketed expandability 45 MW/200,000 sq ft (future, not delivered), Baxtel: no longer operating; DataBridge ex-eSite/AGILE brand MD/PA 2019, NJ inclusion unproven. [A court/B/C, High BNY/Credit Suisse chain, Low Barclays/Goldman specifics]
Sources: Princeton Facilities https://facilities.princeton.edu/projects/high-performance-computing-research-center ; Campus Technology 2013-01-17 https://campustechnology.com/articles/2013/01/17/princeton-university-opens-new-energy-efficient-hpc-research-center.aspx ; https://www.planet.net/history ; NJ BPU 2019-05-28 https://nj.gov/bpu/pdf/boardorders/2019/20190528/5-28-19-IB.pdf ; https://dcmap.us/counties/middlesex-county-nj/ ; DCD https://www.datacenterdynamics.com/en/news/dxc-technology-signs-credit-suisse-colocation-services-deal-acquires-new-jersey-data-center/ ; NJ Courts 2026-06-16 https://njcourts.gov/system/files/court-opinions/2026/02634-2025.pdf ; https://forestnj.com/case-studies/financial/credit-suisse-first-boston ; DCD Clinton https://www.datacenterdynamics.com/en/news/comcast-to-convert-former-bank-into-data-center-in-new-jersey/ ; https://baxtel.com/data-center/comcast-moorestown-nj ; https://baxtel.com/data-center/bny-mellon-somerset ; Princeton Info 2014-03-05 https://princetoninfo.com/business/steel-orca-to-turn-former-pfizer-site-into-data-center/ ; DCK 2015-12-28 https://www.datacenterknowledge.com/infrastructure/data-center-provider-steel-orca-files-for-bankruptcy ; GlobeNewswire 2016-03-31 https://www.globenewswire.com/news-release/2016/03/31/1202449/0/en/agile-data-sites-launches-princeton-nj-data-center-with-official-kick-off-event.html

## 5. Sparse / undisclosed register (honest remainder)

- **2659 Convergence Centers Hanover** — only non-deep row not touched; no reliable public source found in this pass scope. Tier: Undisclosed. Next: NJ corporate registry, Hanover planning/tax records, PeeringDB, address resolution first.
- Builder+established both undisclosed (34 rows listed in coverage): mostly carrier suites (Verizon/Lumen/Cogent non-Pennsauken), enterprise banks (Goldman/Barclays), tenant suites (DataBank Newark, OneNeck), duplicate phase rows, and proposals with developer-only identity. Reason codes: enterprise security; private lease; tenant suite; withdrawn/floated proposal; directory-only.
- MW scope unverified on: Csquare EWR1, CoreSite campus, QTS East Windsor 70, CyrusOne Totowa 16, Cologix Hanover 2.493, DataBank Newark 1.7, H5 2.5, LeFrak 1, Whitelabel 4, Credit Suisse Clifton 7.5, T-Mobile 15.5, Metrobloks 100, Stalwart 150.

## 6. Repeatable enrichment recipe for local Ciel

1. Freeze snapshot + row IDs; never match by name alone. Normalize aliases/former names into an alias table with date ranges.
2. Resolve address/facility code first: operator location page → PeeringDB → municipal tax/planning → SEC exhibits → broker listings as leads only.
3. Classify row level (campus/building/hall-suite/tenant/historical/proposal) before attaching any fact.
4. Search in order: `"<address>" data center`; `"<facility code>" "<operator>"`; `"<operator>" acquires "<city>" data center`; `"<site>" planning board data center`; `"<site>" NJDEP air permit`; `"<operator>" bankruptcy OR sale OR leaseback data center New Jersey`; `"<address>" site:sec.gov`.
5. Mine contractor/designer self-publications for builder (GC/architect/MEP/electrical project pages); label shell vs fit-out vs designer vs developer.
6. Record every fact as: row ID, field, value, scope, event date, source URL, source date/access date, tier A–D/Undisclosed, confidence, conflict note. Conflicts side-by-side, never averaged.
7. Duplicate detection pass: same coordinates; same address; same MW; former/current names; tenant-in-host; campus-total vs building; successive operators.
8. Set `additive` only after capacity-pool reconciliation; default tenant/historical/phase/marketing-total to false.
9. Mark undisclosed explicitly after operator+regulator+court+municipal+trade search, with reason code and search date.
10. Re-check current operator after M&A/bankruptcy waves: Sungard split, Cyxtera bankruptcy, Credit Suisse→UBS/DXC, Verizon→Equinix, CenturyLink/Level 3→Lumen, Cogent 2026 sales, ColoHouse/Hivelocity, Syntax/Core Services.
11. Status hygiene sweep quarterly for proposals: floated/marketed/approved/denied/withdrawn/litigated are different states; NJ municipal bans/moratoria changed at least East Greenwich, Logan, Monroe, Bridgewater, New Brunswick, East Windsor, Newark, Holmdel, Parsippany in 2026 alone.
12. Output coverage table before/after by field × confidence + unresolved list; spot-check 10% of fills against Tier A/B before applying to repo.

Suggested schema additions (for local Ciel, not applied here): `entityLevel`, `address`, `facilityCode`, `builderShell`, `designer`, `developer`, `landlord`, `operator`, `anchorTenant`, `yearBuilding`, `yearDcOpened`, `yearOperatorStart`, `history[]` (event/date/parties/what-transferred), `mwScope`, `srcTierByField{}`, `confidenceByField{}`, `sparseReason`, `duplicateOf`/`campusId`.

