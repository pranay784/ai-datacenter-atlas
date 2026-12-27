# Source Map — where each field is found

Source: complete-research pass 2026-12-27, slice B §§18-20 + evidence tiers.

## 17. Evidence standard, confidence, source tiers

### 17.1 Tiers

| Tier | Source type | Max confidence |
|---|---|---|
| S1 | Primary record: SEC filing, deed/mortgage, permit, court docket, board resolution/minutes, NJEDA/BPU/NJDEP record, executed agreement, C of O | verified |
| S2 | Party self-publication: developer/GC/OEM/operator/tenant press release, portfolio/case-study page, earnings call | reported (verified only for the fact they claim the role; values = reported) |
| S3 | Independent reporting: reputable local/trade press with named sources | reported |
| S4 | Tracker/aggregator estimate (dcmap-type registers, analyst MW/$) | modeled (reported only for existence/location with precision label) |
| S5 | Inference from proxies (job postings → headcount, transfer tax → price, satellite → progress) | modeled, method stated |

**Confidence enum:** `verified` (S1, or S2 role-claim corroborated), `reported` (S2/S3 single-source), `modeled` (S4/S5 or derived), `undisclosed` (searched, not found / confidential). Confidence is per assertion; a facility page shows the mix, never a single badge.

### 17.2 Conflict & correction rules

1. Store every incompatible assertion in one `conflict_group`; display side-by-side with source + date + scope basis. Never average, never silently supersede.
2. Scope-basis mismatch is the first hypothesis (6 MW critical IT vs 16 MW register = basis, not error) — annotate, still keep both.
3. Newer S1 supersedes older S2/S3 for *current value* display, but history remains queryable.
4. Corrections are new assertions with `supersedes_assertion_id`; original stays.
5. Promised vs delivered are different field keys (`jobs.promised`, `jobs.delivered.2027`) — never overwrite promise with outcome.

### 17.3 Undisclosed taxonomy (reason required)

`not_yet` (stage not reached) · `searched_not_found` (recipes + date logged) · `legally_confidential` (special tariff, sealed settlement) · `redacted_or_nominal` (deed $1, redacted agreement) · `not_applicable` (no PILOT in this town) · `pending_filing` (expected in next 10-K / compliance cycle, with expected date) · `conflicted` (values exist but irreconcilable — link conflict group).

### 17.4 Citation minimum

Every displayed fact: value + unit + basis + date + confidence + source link + accessed date. Every undisclosed P0: reason + searched date. No orphan numbers in UI, CSV, or summaries.

---

## 18. Search recipes per field group (concrete, autonomous)

## 18. Search recipes per field group (concrete, autonomous)

Placeholders: `{facility}` `{codename}` `{developer}` `{spv}` `{town}` `{county}` `{parcel}` `{tenant}` `{gc}`. Run in order; log recipe + date + hits per field; stop when S1 found or recipe set exhausted (then undisclosed/searched_not_found + recheck date). Prefer DuckDuckGo per Minato's standing search preference; `site:` operators work there.

**Originator / ownership:** `"{facility}" announced developer` · `"{spv}"` exact · `site:sec.gov "{developer}" "{town}" data center` · NJ business entity search on SPV name · `"{codename}" data center {town}` (codename unlocks permits).
**Land:** county clerk deed search by SPV + parcel block/lot · `"{parcel}" {town}` · `"{developer}" acquires acres {town}` · broker case studies: `"{broker}" data center land {county}` · recorded memoranda of option under landowner name.
**Entitlement/legal:** `site:{town}.gov planning board data center` + minutes/resolutions PDFs · `"{facility}" planning board hearing` · NJ eCourts civil search by SPV/developer/town · PACER for federal (Clean Air Act) · `"{facility}" lawsuit OR opposition OR moratorium` · NJDEP DataMiner by facility name/address (air, water, remediation, tanks).
**Capital/incentives:** `site:njeda.gov "{developer}" OR "{facility}"` board memos · `"{facility}" PILOT ordinance` + municipal code/resolutions · county mortgage records under SPV (loan amount = verified floor) · `site:sec.gov "{developer}" credit agreement data center` · rating agency: `"{developer}" data center rating` · insurer/broker: `"{facility}" builder's risk OR OCIP`.
**Design/GC/trades/OEM:** firm portfolio mining — `"{facility}" site:{firm}.com`, and reverse: `"{town}" data center architect OR "general contractor"` · permit contractor-of-record via construction office · `"{gc}" "{town}" data center` · OEM: `"{facility}" generator OR UPS OR chiller case study`, air permit for generator make/model · trade press (Data Center Dynamics, Bisnow, local business journal).
**Utility/fiber/water:** `site:njbpu.gov "{developer}" OR "{town}" large load` · PJM interconnection queue search (generation + load requests) · utility tariff sheet for rate class · `"{facility}" substation MW` · carrier: `"{facility}" fiber carrier on-net` · water authority minutes `"{facility}" water allocation MGD`.
**Commissioning/tenants:** `"{facility}" commissioning agent` · Cx firm case studies by town/developer · `site:sec.gov "{tenant}" capacity agreement` / 8-K material contract · both-sides press releases (landlord + tenant) · earnings-call transcripts `"{facility}" energised MW`.
**Operations/maintenance/workforce:** operator job postings by site (headcount/wage modeled) · NJEDA annual compliance/certification · NJ WARN list by operator · FM/OEM service case studies `"{facility}" maintenance contract` · fire/generator test permit records.
**Transfers/refi/tax:** deed + mortgage sweep by SPV/parcel quarterly · `"{facility}" sold OR refinanced OR recapitalised` · broker sale announcements · municipal tax/PILOT payment records · assessor + tax-appeal filings.
**Expansion/end-of-life:** quarterly deed sweep on adjacent parcels · demolition/replacement-equipment permits · industrial auction listings by operator/town · NJDEP remediation/tank closure by address · `"{facility}" decommission OR closure OR repurpose`.

**Cadence summary:** entitlement/construction monthly; operating quarterly (annual for compliance/tax/performance); transfers/adjacent-land quarterly deed sweep; undisclosed P0 re-search every 6 months or on stage change, whichever first; case-study lag sweep 6 months after energisation (Cx/trades/OEM publish late).

---

## 19. Actors a naive brief misses (consolidated flag list)

Site-selection consultant · government/utility economic-development recruiter · land option holder · title insurer · surveyor · LSRP/environmental consultant · board's own engineer/planner + peer reviewer (paid by applicant escrow) · hearing expert witnesses (noise/traffic/appraisal) · permitting expediter · fire marshal / FM Global insurer engineer · lender's/independent engineer · insurance broker + OCIP administrator · surety (performance + decommissioning bonds) · bond counsel/underwriter · incentive-compliance auditor · owner's rep/program manager · cost consultant · electrical/mechanical subs (scarce capacity) · precast/steel fabricators · QA testing agency + special inspector · heavy-haul contractor · equipment packager/integrator · battery OEM/recycler · fuel supplier/polisher · GPU lessor · RTO (PJM) distinct from utility · interconnection consultant · dark-fiber IRU holder · water/wastewater authority · energy/REC/curtailment aggregators · NETA + TAB firms · tenant's Cx witness · leasing/sales brokers · tenant fit-out GC · neocloud reseller layer · property manager vs facility operator · staffing agency · remote NOC provider · OEM service arms vs independent maintainers · water-treatment provider · building-trades council + JATC sponsor · prevailing-wage auditor · appraiser · tax assessor + appeal counsel · loan servicer/special servicer · industrial auctioneer/asset reseller · scrap dealer/smelter · R2 recycler + manifest transporter · tank-closure + demolition/abatement contractors · final-handler manifest signer.

**Rule:** if an actor can stop the project, certify it, finance it, insure it, or sign its last manifest — they get a registry row, however small their contract.

---

## 20. Implementation order for local Ciel (no Minato commands needed)

1. Implement §16 schema + §1 envelope + enums; migrate existing 33 + NJ-10 + NJ-110 facts as assertions with current confidence labels (do not upgrade confidence in migration).
2. Burn down known zeros in GAP_AUDIT order: NJ-10 trade packages + OEMs → 33-campus originator/legal structured → NJ-110 tier/source tagging (accept sparse, label it) → actor registry view → promised-vs-delivered verification.
3. Add P0 fields this model adds beyond RESEARCH_BRIEF: lender/mortgage amount, insurer/broker, interconnection queue + contract demand, Cx agent re-search loop, decommissioning obligation at approval, final handler, adjacent-parcel deed sweep.
4. Autonomous loop: weekly queue = assertions past `next_recheck_at` + facilities with stage-change events + undisclosed P0 older than 6 months. Report completeness score deltas, conflicts opened/closed, actors added. Escalate only per §0.7.
5. UI rule: every number shows basis + date + confidence + source; every undisclosed P0 shows reason + searched date; conflicts render side-by-side. CSV export carries the same columns (atlas already exports context-aware CSV — extend columns, don't fork format).
