# Local Ciel — Next Sprints

Minato only says **"do sprint N"**. Each sprint: implement, test, receipt
(counts before/after + files changed + commit SHA). Do not push without
Minato's word. Never upgrade confidence when migrating facts. Conflicts
side-by-side. Undisclosed ≠ zero.

## Sprint 1 — Schema + assertion envelope
Implement `LIFECYCLE_SCHEMA.md` §16 model (facility/phase/parcel, actor/
alias/role, contract payer→payee, event, append-only assertion, source,
permit, case, incentive, interconnection, equipment, lease) as data files
beside existing JS; add `mw_basis`/`inv_basis` enums and IDs to NJ-10 +
actors (kill name-string joins and positional arrays).
Accept: schema validates all 33+10+110 records; round-trip counts match
`coverage.json`; no confidence upgraded.

## Sprint 2 — Apply 33-campus findings
Enter slice D findings (`RESEARCH_FINDINGS_2026-12-27.md` §D): originator
33/33, legal 24/33, anchor 17/33, GC/design 19/33, lenders 10/33; apply
the 8 material corrections as conflict pairs, not overwrites.
Accept: coverage script shows new counts; every new fact has URL+date+
confidence; Lordstown/Lambda/Fairwater-GA/Nebius/Saline/Port-Washington/
Doña-Ana/Colossus corrections visible side-by-side.

## Sprint 3 — Apply NJ-10 findings
Enter slice C: 86 facts (Kenilworth $555M loan/PILOT/counsel, Vineland
trades/OEMs/Bloom finance/counsel, legacy colo counsel/finance/OEMs,
Equinix Sep 2026 spill superseding "none found"). Record 41 undisclosed
with reason codes; Cx/queue/tariff as structural undisclosed + recheck dates.
Accept: counsel systematised >0, lender terms on ≥4/10, conflicts =14 kept.

## Sprint 4 — NJ-110 identity + enrichment
Apply slice E entity-resolution rules first (merge/flag Planet-Tellurian,
Chirisa-Digital Fortress, CoreSite NY2/NY3, stale tenant rows; add missing
Centersquare EWR3 row; fix stale names/statuses), then 145 fills
(builder 25→56, established 0→34, operator history 0→80).
Accept: additive MW total splits by status (operational 1,043.69 MW shown
separately); no duplicate additive pairs remain unflagged.

## Sprint 5 — Data-quality fixes from audit
Fix `gpuNum:0` undisclosed-as-zero (28/33), `legal:""` → explicit
undisclosed, NJ-110 deep-note copy inflation (7 texts × 25 rows labelled),
`tier` vocabulary split (colo/colocation), states per-row source/date,
README file list + confidence claim.
Accept: audit script rerun; undisclosed≠zero violations = 0; GAP_AUDIT
table regenerated from coverage.json, not hand-typed.

## Sprint 6 — Autonomous recheck queue
Implement `SOURCE_MAP.md` recipes + cadences as a dated recheck queue
(Cx case-study lag sweep, contractor/OEM self-publication, county mortgage
sweeps, NJBPU tariff watch to 2028, promised-vs-delivered post-opening).
Escalate to Minato only for verdict-changing conflicts, login/OPRA/payment
blockers, scope calls.
Accept: queue file with next-recheck date per undisclosed field; one dry
run receipt with zero fabricated fills.
