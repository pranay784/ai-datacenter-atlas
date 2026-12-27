# Complete Research — AI Data Center Atlas

Prepared 2026-12-27 by Ciel (complete-research pass). Audited HEAD `722063f`;
clone HEAD at integration `5a4fc2e` (local Ciel pushed legal backfills to
22/33 during the pass; `docs/coverage.json` regenerated at `5a4fc2e`).
Pushed to pranay784/ai-datacenter-atlas main by Ciel on 2026-12-27 at Minato direction.

## The answer in one page

Minato's question was: *what information do I even need, from who created it
to who handled it?* The lifecycle chain is:

**Originator/sponsor → land assembler/broker → entitlement (permits, legal,
community) → capital (equity, lenders, insurers, tax/PILOT) → design team →
GC + trade packages → equipment OEMs → utility/interconnection/fiber/water →
commissioning → anchor tenants → operations → maintenance vendors →
workforce → ownership transfers/refinancing → expansion → decommissioning →
final handler (scrap/remediation/manifest signer).**

For every stage the commercial questions are the same five: **who decided,
who paid, who got paid, who bears risk, who can stop it.** A facility record
is complete when each stage names its actors, contracts (payer→payee, value,
date), and evidence (source URL + date + confidence), with undisclosed
recorded as a finding — never as zero, never averaged away.
Full field dictionary: `LIFECYCLE_SCHEMA.md`. Where to find each field:
`SOURCE_MAP.md`. New researched facts: `RESEARCH_FINDINGS_2026-12-27.md`.
Exact work order for local Ciel: `LOCAL_CIEL_NEXT_SPRINTS.md`
(Minato only needs to say "do sprint N").

## Measured coverage (script-counted at 722063f; legal now 22/33 at 5a4fc2e)

| Section | 33 campuses | NJ-10 | NJ-110 |
|---|---|---|---|
| Originator | 0/33 structured (33 templated stubs) | 8/10 chain | 0/110 |
| Land | 33/33 text, unstructured | 8/10 | 0/110 |
| Money/lenders | capex 33/33 ($239.2B, scope varies); lenders 0 structured | $-priced contracts in 4/10 projects | 0/110 |
| Design team | 0/33 | 3/10 named | 0/110 |
| Permits/legal | 7/33 at audit → 22/33 at 5a4fc2e | 10/10 | 25/110 note, 11 substantive |
| GC/trades/OEMs | named-specific GC 3/33, self 5, portfolio-modeled 16, undisclosed 9 | 22 trade rows, 6 $-priced | 25/110 builder note (=7 distinct texts copied) |
| Commissioning | 0/33 named | 0/10 named | 0/110 |
| Tenants/anchor | 33/33 present, 8 long-form | 9/10, 1 priced | 25/110 note |
| Ops/maintenance | 0/33 | 10/10 model, vendors/values undisclosed | 25/110 note |
| Power/water/queue | power text 33/33; queue/tariff 0 structured | queue/tariff 0 | MW 59/110 |
| Transfers | 0/33 | 9/10 | 0/110 |
| Expansion/decon | phases numeric; decon 0 | 0 structured | status only |
| Workforce | 33/33 round-100 modeled, unflagged | 6/10 substantive | 0/110 |
| Community | 0/33 field | opposition rows only | 0/110 |

Machine-readable: `coverage.json` (regenerate with the audit script in
Appendix of the audit slice, reproduced in findings doc §A).

## Biggest commercial gaps (ranked)

1. **Commissioning agent: 0/43 named** (NJ-10 10/10 undisclosed; 33-campus
   31/33 still undisclosed after this pass, 1 reported claim). Structural:
   Cx firms rarely self-publish per site; air permits and Cx-firm case
   studies after a 6-month lag are the backdoor.
2. **Trade-package $ splits** — GC headline hides electrical/mechanical/civil
   economics. NJ-10: 22 rows, only 6 priced.
3. **Anchor $/kW** — NJ-10 disclosed 0/10 (1 modeled: Microsoft–Nebius
   ≈$967/kW-mo on 300 MW, $921 on 315 MW, both kept). 33-campus: 17/33
   priced/termed or explicit unnamed/withdrawn after this pass.
4. **Interconnection queue position + tariff $/kW-month: 0/10 NJ** —
   structural, not laziness: no NJ large-load tariff filed yet; BPU
   standards due Jul 2027 (Fair Share Act), tariffs ~early 2028.
5. **Lenders/debt** — recoverable where SPV/project finance forces
   disclosure (this pass: Kenilworth $555M delayed-draw SOFR+3.75%;
   Hyperion $27.3B 6.581%; Saline $14B bonds; Frontier $23.25B +
   Port Washington $14.75B; Abilene $9.6B; 10/33 campuses priced).
6. **Basis errors** — most wrong numbers are scope-basis errors (MW basis,
   capex basis, campus vs building). Schema must carry `mw_basis` /
   `inv_basis` enums; 8 material repo corrections found this pass
   (Lordstown, Lambda KC, Fairwater GA, Nebius FI, Saline, Port Washington,
   Doña Ana, Colossus merchant-landlord shift).
7. **NJ-110 identity** — duplicate/additive double-counts (Planet/Tellurian,
   Chirisa/Digital Fortress, CoreSite NY2+NY3 as 3 rows, stale tenant
   rows), stale names/statuses, missing Centersquare EWR3 row. This pass
   touched 84/85 non-deep rows: +31 builder, +34 established-year,
   +80 operator-history fills if applied.

## What this pass found (counts)

- NJ-10: **86 new sourced facts**, 41 still-undisclosed findings,
  14 conflicts side-by-side.
- 33 campuses: originator structured **33/33**, legal material **24/33**,
  anchor priced/termed-or-finding **17/33**, site GC/design **19/33**,
  site lenders priced **10/33**, Cx named **1 reported**.
- NJ-110: **145 field fills** across 84 rows if applied; 34 rows remain
  sparse on builder+established with reason codes.
- Audit: stale GAP_AUDIT table proven (see correction note there),
  double-count and schema findings in findings doc §A.

## Research order from here

Schema first (assertion envelope + basis enums), then apply this pass's
findings as data, then burn down zeros in commercial order: Cx backdoor
sweeps, trade/OEM self-publication mining, SPV debt, anchor contracts,
NJ-110 identity fixes, promised-vs-delivered post-opening checks.
Sprint-by-sprint: `LOCAL_CIEL_NEXT_SPRINTS.md`.

## Genuinely undisclosed (do not chase weekly)

NJ commissioning agents, PJM queue positions, NJ large-load tariff,
anchor $/kW for NJ-10, most trade $ splits, metered PUE/WUE, maintenance
contract values, decommissioning chains (none exist yet — capture the
obligation at approval). Recheck cadences are in `SOURCE_MAP.md`.
