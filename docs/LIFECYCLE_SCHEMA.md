# Lifecycle Schema — field dictionary, actor/contract/event model, evidence standard

Source: complete-research pass 2026-12-27, slice B. Audited HEAD `722063f`.

## 0. How local Ciel uses this document (autonomy rules)

1. **Every facility is a lifecycle, not a page.** A facility always sits in exactly one *current stage* (§1–§15 below) per *phase* (Phase 1 operating while Phase 2 is in entitlement is normal). Stage advances only on evidence (a dated event record), never on press-release tense.
2. **Collect by stage-gate, not by curiosity.** When a facility enters a stage, the P0 fields for that stage become due; P1 due within the stage; P2 opportunistic. Do not deep-dive maintenance vendors for a site that has not closed land; do not leave originator blank for an operating site.
3. **Priority tiers:** `P0` = without it the facility cannot be commercially explained (who pays / who risks / who decides). `P1` = needed for market intelligence and actor registry totals. `P2` = completeness / forensic.
4. **Undisclosed is a value with a reason** (taxonomy in §17.3), plus `searched_at` + recipes tried. Re-search undisclosed P0 fields on the cadence in each table; never silently carry a blank forward.
5. **Conflicts stay side-by-side.** Never average, never pick a winner silently (see §17.2). The atlas already does this correctly: e.g. CoreWeave NEST 11 — 40 MW planned load (CoreWeave) vs 250 MW campus press figure; $1.8B company investment vs $889.9M borough-ordinance project cost vs $1.2B 2024 lease release. Kenilworth jobs 1,500+/143 vs 600/20–25. Keep that discipline in structured form.
6. **Actor-first accumulation.** Every named organisation/person in any field gets/updates an `actor` row (§16). The registry is the product: "DPR has built X MW in NJ; Etzel holds Y maintenance scope" only works if actors are resolved once, not re-typed per facility.
7. **Escalate to Minato only for:** (a) a P0 conflict that changes the commercial verdict, (b) a source that requires his login/OPRA filing/payment, (c) a judgement call on scope (new jurisdiction, new facility class). Everything else: collect, label confidence, proceed.
8. **Completeness score per facility-stage:** `P0 filled (incl. searched-undisclosed) / P0 total`. Report the score, not adjectives. Current known zeros to burn down first (from GAP_AUDIT): commissioning agent named 0/43; trade-package $ split almost nowhere; construction-loan lenders/pricing largely undisclosed; interconnection queue position / contract demand / $/kW-month unknown for all sites; OEM per site rarely named; NJ-110 deep fields missing for 85 unmatched rows.

---

## 1. Universal fact envelope (applies to every field in every stage)

No field is stored as a bare value. Every field instance is an **assertion**:

| Envelope field | Type / unit | Rule |
|---|---|---|
| `facility_id` (+ `phase_id` if phased) | FK | Stable ID; phases are child records, never new facilities |
| `field_key` | enum from this dictionary | e.g. `land.close_price`, `gc.contract_value` |
| `value` + `unit` | typed: USD, MW, kW, acres, sq ft, FTE, %, $/kW, $/MW, $/sq ft, months, date | Always store unit + scope basis (e.g. MW = critical IT vs utility vs gross; capex = shell vs shell+fit-out vs +IT) |
| `value_date` | date the fact was true / effective | Distinct from `observed_at` (when we found it) and `source_published_at` |
| `actor_id(s)` + `role` | FK + role enum | Who did / paid / received / decided — direction matters (payer → payee) |
| `contract_id` / `event_id` | FK, nullable | Link money and dates to the instrument that created them |
| `source_url`, `source_title`, `source_published_at`, `accessed_at` | URL + dates | Mandatory. No URL = not a fact, it's a note |
| `source_tier` | S1–S5 (§17.1) | Determines max confidence |
| `confidence` | verified / reported / modeled / undisclosed (§17.1) | Per assertion, not per facility |
| `quote_or_locator` | short excerpt / page / docket line | So a human can re-find it in <60s |
| `conflict_group_id` | nullable | Groups side-by-side conflicting assertions on same field |
| `undisclosed_reason` | enum, when value is undisclosed | §17.3 |
| `next_recheck_at` | date | From stage cadence; drives autonomous re-search queue |

**Dates:** always record which date it is — announced / signed / filed / approved / effective / closed / energised / expired. A PILOT "2026" is useless; "adopted 2026-03-10, effective tax year 2027, 30-yr term" is intelligence.

---

## 2. Stage 0 — Identity & conception / originator ("whose idea was it?")

**Gate question:** Can we name the human/entity who first proposed this, why here, and who owns the vehicle that will build it?
**Commercial lens:** Originator = who took first risk and usually controls site selection, incentives negotiation, and exit. Owner ≠ operator ≠ tenant — conflating them destroys every downstream $/MW comparison.

| Field (priority) | Entity / role · contract/event type | Value + unit + date | Why it matters (pays / risks / decides) | Where to find it | Cadence | Undisclosed handling |
|---|---|---|---|---|---|---|
| `facility_id`, current name, codenames, former names (P0) | Facility identity | Text; name-change dates | Codenames (e.g. project names in permits) are the join key across dockets that never use the marketing name | Permits, planning dockets, SEC filings, press releases | On discovery; review quarterly | Record all aliases found; alias list never "complete" |
| `originator` (P0) | Person/entity · origination / LOI / announcement event | Actor + announcement/LOI date | First risk-taker; often the party who negotiated incentives and land options | Developer press release, NJEDA board memo, planning-board application (applicant ≠ owner often reveals originator), local press | Once; recheck if ownership flips pre-construction | `searched_not_found` is common for hyperscaler self-builds — record parent corporate real-estate team as reported originator only if sourced |
| `sponsor_type` (P0) | Developer / hyperscaler self-build / neocloud / colo / utility-led / government-recruited | Enum | Predicts financing, tenant model, disclosure quality | Originator's business model; incentive application | Once | Modeled from sponsor identity, label modeled |
| `ownership_chain` (P0) | Parent → subsidiary → project SPV → JV partners · corporate formation / JV agreement | Actor chain + % shares + formation dates | SPV is who signs loans, PILOTs, leases; JV % = who actually bears capex | Secretary of State business search, SEC 10-K subsidiary exhibits, UCC filings, deed grantee name | At land close, at financing, at any transfer | SPV name from deed/permit even if % undisclosed |
| `owner_vs_operator_vs_tenant` (P0) | Three separate role assignments | Actor per role + effective dates | Rent, opex, and capex sit with different parties in each model | Lease announcements, operator press releases, tax records (owner of record) | Quarterly while operating | Never infer operator = owner |
| `site_selection_drivers` (P1) | Originator · stated rationale | Ranked drivers: power price/availability, fiber, latency, land, tax, water, queue position — attributed quote | Reveals what the site is actually competing on; predicts expansion/retention | Incentive applications (but-for statements), press releases, hearing testimony | Once | Attributed only; silent inference forbidden — label modeled if inferred |
| `prior_use_prior_tenant` (P1) | Site/building history | Prior use + dates | Brownfield liability, retrofit vs greenfield cost basis | Deeds, environmental reports, local press, Sanborn/assessor records | Once | — |
| `announced_scale` (P0) | Originator · announcement | MW (state basis), sq ft, acres, capex USD, jobs — each as separate assertion | Baseline for promised-vs-delivered; scope basis prevents false $/MW | Press release, incentive award, planning application | At announcement; supersede, never overwrite | Keep every vintage; revisions are events |

**Naive-brief misses here:** the *site-selection consultant* (often paid by the developer, shapes incentive ask), the *government recruiter* (NJEDA / county economic development / utility economic-development team — they decide what gets offered), the *land option holder* who originated the assemblage before the developer appeared.

---

## 3. Stage 1 — Land assembly / broker

**Gate question:** Who controlled the dirt, what did it cost, in what sequence, and what encumbrances came with it?
**Commercial lens:** Land basis + option structure = developer margin and walk-away cost. Broker/assembler identity predicts the next assemblage.

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `parcel_ids`, acreage, coordinates + precision class (P0) | Parcels | Block/lot or APN, acres, lat/lon + precision (site/municipality) | Join key to every county record | County land records / tax assessor, GIS parcel viewer, deed | Once; on subdivision | Precision label mandatory (atlas already does this) |
| `prior_owner_chain` (P0) | Sellers in sequence · deeds | Actor + deed date per transfer | Shows assemblage vs single-parcel buy; flips = speculation margin | County clerk / register of deeds, title records | Once, backfill 2 transfers min. | — |
| `land_close_price` per parcel (P0) | Buyer (SPV) → seller · deed / PSA close | USD + $/acre + close date | Land basis in $/MW stack | Deed transfer tax / consideration, county records, press, SEC filing if material | At close | NJ deeds often show consideration; if nominal ($1), record `redacted/nominal` + transfer-tax-implied value as modeled |
| `option_agreements` (P1) | Option holder → landowner · option contract | Option fee USD, strike, expiry | Who controlled site before announcement; expiry = schedule pressure | Memoranda of option in county records, planning applications | At discovery | Usually undisclosed; memorandum existence is itself a finding |
| `assembler_broker` (P0) | Broker / land assembler · brokerage agreement | Actor + commission %/USD if disclosed | Repeat assembler = pipeline intelligence | Press releases, broker self-publication, planning testimony | Once | Searched-not-found common; check broker case studies |
| `title_insurer_surveyor` (P2) | Title company, surveyor · title policy / ALTA survey | Actor | Title defects / easements constrain layout | Recorded surveys, planning submissions | Once | Rarely public; P2 only |
| `easements_encumbrances` (P1) | Easement holders (utility, fiber, access) · recorded easements | Type, holder, width/route | Fiber/power easements are often the real site value | County records, site plan | Once | — |
| `zoning_before_after` (P0) | Municipality · rezoning / redevelopment designation / variance | Zone codes + ordinance no. + adoption date | Entitlement value creation moment; who captured it | Municipal ordinances, planning/zoning board minutes & resolutions | At each action | — |
| `environmental_phase` (P1) | Environmental consultant, LSRP (NJ Licensed Site Remediation Professional) · Phase I/II, remediation | Findings, remediation cost USD, who paid | Brownfield cost/liability allocation | NJDEP DataMiner / Site Remediation records, planning submissions | At entitlement | LSRP name is public in NJ — collect it |
| `geotech_flood_wetlands` (P2) | Geotech engineer · reports; FEMA flood zone; wetlands delineation | Findings summary | Foundation cost, insurability, layout constraints | Planning submission appendices, FEMA maps, NJDEP permits | Once | — |

**Misses:** option holder (above), *title insurer* and *surveyor* (their documents define buildable area), *environmental consultant/LSRP* (in NJ they, not the developer, certify cleanup), *adjacent-parcel owners* who later become plaintiffs or sellers of expansion land.

---

## 4. Stage 2 — Entitlement / permits / legal / community

**Gate question:** What permission was needed, who granted it, who opposed it, what conditions were attached, and what is still litigated?
**Commercial lens:** Entitlement conditions (noise limits, generator caps, PILOT, community benefits, decommissioning bonds) are permanent opex/capex constraints. Opposition counsel and hearing experts repeat across towns — registry value.

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `permit_register[]` (P0) | Applicant → deciding body · each application: site plan, building, air (generator), water/wastewater, wetlands, road opening, height variance | Permit type, no., filing date, deciding body, outcome, conditions | The complete paper trail; conditions = cost | Planning/zoning dockets, municipal clerk, NJDEP permits, construction office (OPRA if needed) | Monthly during entitlement; quarterly after | Application existence ≠ approval — record status enum: filed/pending/approved/denied/appealed/expired |
| `hearing_record[]` (P1) | Board + witnesses both sides · public hearing | Date, body, notable testimony, expert witnesses named | Experts (noise, traffic, appraisal) are repeat actors | Board minutes, transcripts, local press | Per hearing | Minutes summary acceptable; label reported |
| `studies[]` noise/traffic/water/air (P0) | Study author (consultant) · commissioned study | Author, date, headline finding + unit (dBA at property line, trips/day, MGD) | These documents decide hearings (GAP_AUDIT #10) | Planning submission appendices | At filing | Referenced-but-not-collected is a gap state — record reference |
| `litigation_register[]` (P0) | Plaintiffs, defendants, counsel both sides · civil/administrative case | Case name, court, docket no., claims (nuisance, MLUL, Clean Air Act…), filings, rulings, settlement, status | Delay risk, settlement cost, precedent for next town | Court dockets (NJ eCourts, PACER), press | Monthly while active | "None found" must carry searched_at + courts searched (NJ-10 standard) |
| `enforcement[]` (P0) | Regulator → operator · fine / consent order / stop-work | Assessed vs settled USD, cure deadline, status | Operating cost + reputation; consent orders reveal real performance | NJDEP enforcement, EPA ECHO, municipal code enforcement, OSHA | Quarterly operating | — |
| `community_benefits_agreement` (P1) | Developer ↔ municipality/community org · CBA | USD, duration, what it funds, approval vote | True cost of permission; fiscal sponsor is an actor | Council resolutions, CBA document, press | At adoption | — |
| `opposition_support_actors[]` (P1) | Organisers, counsel, chambers, unions, officials | Actor + stance + role | Predicts next fight; union support often trades for PLA | Hearing testimony, press, court filings | Per event | — |
| `counsel_chain` (P1) | Law firms: developer, municipality, plaintiffs, bond counsel | Firm + matter | Legal chain is part of record; firms repeat | Filings, resolutions, engagement letters in minutes | Per matter | GAP_AUDIT #7 — systematise now |
| `conditions_of_approval[]` (P0) | Board → developer · resolution conditions | Each condition as structured item (noise cap dBA, generator hours, landscaping, bond USD, reporting duty) | Conditions are enforceable opex; bond = end-of-life security | Board resolution | At approval | Never summarise away numeric conditions |
| `moratorium_policy_context` (P1) | Municipality/county/state · ordinance | Ordinance, effective dates, applicability | Explains pauses (atlas: Charlotte/York moratoria in land work; Clonee context) | Municipal code, press | Quarterly | — |

**Misses:** *hearing expert witnesses* (acoustical engineer, traffic engineer, appraiser — hired guns whose testimony moves votes), *planning board's own professionals* (board engineer/planner, paid via developer escrow — they decide), *permitting expediter*, *fire marshal / FM Global insurer engineer* (their requirements shape design), *community-benefit fiscal sponsor*.

---

## 5. Stage 3 — Capital / lenders / insurers / tax-PILOT

**Gate question:** Whose money, on what terms, who guarantees completion, who insures construction and operation, and what public money offsets it?
**Commercial lens:** Capital stack determines who can force a sale/refi, what $/MW must be earned, and whether incentives survive a transfer. Lenders/insurers are the least-collected, highest-signal actors (GAP_AUDIT #6).

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `total_capex` + `capex_per_mw` (P0) | Sponsor · budget/announcement | USD, $/MW, scope basis (shell / +fit-out / +IT), date, vintage | Comparability across facilities | Press release, incentive application, SEC filing, ordinance project cost | Each vintage | Conflicting vintages side-by-side (CoreWeave example §0.5) |
| `equity_sources[]` (P0) | Equity investors incl. JV %, tax-equity if any · equity commitment | Actor, USD, %, date | Who bears first loss | SEC filings, press, NJEDA memos | At close; on change | % often undisclosed — actor + role still recorded |
| `construction_debt` (P0) | Lender(s), agent bank, arranger · construction loan | USD, pricing (spread bps over benchmark), tenor, LTC %, covenants if public, close date | Lender = de facto co-decider on delays/change orders | SEC filings (material credit agreements), UCC, mortgage records (county), press, lender self-publication | At close; on refi | Mortgage recorded amount is verified even when pricing undisclosed — collect it |
| `permanent_debt_refi` (P0) | Lender / CMBS / private credit · term loan / securitisation | USD, rate, maturity, DSCR/LTV if public | Maturity wall = sale/expansion trigger | SEC, CMBS offering docs, county mortgage records, rating agency reports | At event | — |
| `lenders_engineer_independent_engineer` (P1) | IE firm · lender's technical review | Actor | IE certifies budget/schedule to lender; repeats across deals | Loan docs if public, IE self-publication | Once | Usually undisclosed; check IE case studies |
| `guarantors_completion_support` (P1) | Parent guarantor · completion guaranty / sponsor support | Actor, cap USD | Who pays if GC fails | SEC filings, loan summaries | At close | — |
| `insurance_program` (P1) | Broker + carriers · builder's risk, OCIP/CCIP, property, liability, cyber | Broker, carrier, limits USD, premium if public, OCIP vs CCIP | OCIP/CCIP decides who controls safety/claims; broker is repeat actor | Permit filings (certificates), broker/carrier self-publication, public-owner procurement | At construction start; renewal annual | Almost always undisclosed values — record broker/carrier if found, else searched-undisclosed |
| `surety_bonds` (P1) | Surety · performance/payment bonds, decommissioning/removal bond | Actor, bond USD, obligee | Bond amount = municipality's end-of-life security | Board resolution conditions, public procurement | At approval/construction | — |
| `tax_incentives[]` (P0) | Awarding body (NJEDA etc.) → recipient · tax credit / grant | Programme, USD, vote/date, job/wage conditions, clawback terms, compliance status | Public money with conditions = contingent liability | NJEDA board memos/minutes, state incentive databases, SEC | At award; annual compliance | Conditions verbatim; compliance status separate assertion per year |
| `pilot_abatement` (P0) | Municipality/county/school district ↔ SPV · PILOT / abatement / tax-equivalence agreement | Term years, annual payment USD (schedule), % retained locally, escalation, ordinance no. | Determines local fiscal verdict; survives sale usually | Municipal ordinance + financial agreement (often OPRA-able), county records | At adoption; annual payment check | Schedule table, not just Year-1 number |
| `utility_infrastructure_split` (P0) | Utility vs customer · substation / feeder funding | USD each side, who owns asset | Hidden capex; ratepayer-impact politics | Utility commission filings (NJBPU), interconnection agreement summaries, hearing testimony | At agreement | Frequently contested — record both parties' figures side-by-side |
| `rating_agency_actions` (P2) | Rating agency · rating on project/parent debt | Rating, outlook, date | Independent credit verdict | Rating agency press releases | Per action | — |

**Misses:** *lender's engineer*, *insurance broker + OCIP administrator*, *surety*, *bond counsel + underwriter* (PILOT/industrial revenue bonds), *tax-credit compliance consultant / auditor* (certifies jobs to NJEDA), *property-tax appeal counsel* (later stage, same registry), *appraiser* (valuation at refi/sale).

---

## 6. Stage 4 — Design team

**Gate question:** Who drew it, under what delivery model, to what standard, and who checked the design?
**Commercial lens:** Design team identity predicts buildability, PUE, and who is liable when performance misses. Firms self-publish — cheapest intelligence in the lifecycle (GAP_AUDIT #3).

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `architect_of_record` (P0) | Architect · design contract | Actor, fee USD if disclosed, award date | Liability + repeat-player signal | Firm portfolio pages, permit drawings title block, press | Once per phase | Title block on filed drawings is verified source |
| `structural_mep_civil_engineers[]` (P0) | Each discipline firm · design subcontracts | Actor per discipline | MEP engineer decides power/cooling architecture | Firm self-publication, permit submissions | Once per phase | Bala/E-Finity/NEP at Vineland is the model entry |
| `delivery_model` (P0) | Owner ↔ GC/designer · design-bid-build / design-build / CM-at-risk / IPD / turnkey JV | Enum + contract form if known | Risk allocation: who eats overruns | Press, procurement docs, GC announcements | At award | NEP JV/turnkey at Vineland pattern |
| `owners_rep_program_manager` (P1) | Owner's rep / PM firm · agency agreement | Actor | Often the real decision-maker day-to-day | Self-publication, LinkedIn/job postings (reported tier) | Once | — |
| `cost_consultant_qs` (P2) | Cost consultant · estimating | Actor | Budget credibility | Self-publication | Once | — |
| `design_standards` (P1) | Certifier (Uptime Tier, LEED, etc.) · certification | Standard + level + certifier + date | Market positioning; Tier claims vs certified distinction | Uptime Institute registry, USGBC directory, spec sheets | At certification | Claimed ≠ certified — separate fields |
| `design_capacity_spec` (P0) | Design team · basis of design | Critical IT MW, redundancy (N/N+1/2N), rack density kW, cooling type, design PUE | The spec every later actual is judged against | Spec sheets, planning submissions, marketing | At design; on revision | MW basis mandatory (CyrusOne NYM2 6 vs 16 MW conflict is a basis problem) |
| `peer_reviewers` (P2) | Reviewing engineer (e.g. Ostergaard review at Kenilworth) · peer review | Actor + scope | Municipalities hire reviewers paid by applicant escrow | Board minutes | Per review | — |

**Misses:** *owner's representative*, *cost consultant*, *board's peer reviewer*, *acoustical / CFD / arc-flash / short-circuit study authors*, *commissioning agent engaged at design stage* (next stages), *BIM/VDC coordinator*.

---

## 7. Stage 5 — General contractor + trade packages

**Gate question:** Who physically built it, package by package, for how much, with whose labour, and what went wrong?
**Commercial lens:** Biggest commercial-intelligence gap (GAP_AUDIT #4). GC headline hides the $ split; electrical + mechanical packages are where margin and scarcity live.

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `gc_cm` (P0) | GC / construction manager · prime contract | Actor, contract value USD, award date, procurement route (bid/negotiated/GMP), GMP vs lump sum | Prime risk holder | GC press release/portfolio, permit (contractor of record), press, OSHA establishment records | At award | Permit contractor-of-record is verified fallback when press silent |
| `trade_packages[]` (P0) | One row per package: civil/earthwork, concrete, steel, precast, envelope, roofing, electrical, mechanical/HVAC, plumbing, fire protection, controls/BMS, low-voltage/fiber inside plant, commissioning support | Contractor actor, value USD, tier (prime/sub/sub-sub), union/open-shop, award date | $ split by trade = market map; electrical/mechanical subs are capacity-constrained nationally | Contractor/OEM self-publication (DPR, Holder, Etzel, TBL, Northeast Precast pattern), GC portfolio, union announcements, permit sub-listings | Monthly during construction | Value undisclosed is expected — actor + package + searched_at still P0-complete |
| `self_perform_vs_sub` (P1) | GC · self-perform scope | Packages self-performed | GC margin/capability signal | GC publications | Once | — |
| `schedule_milestones[]` (P0) | GC/owner · events: land close, groundbreak, topping-out, energisation, phased occupancy, C of O | Date per milestone + planned vs actual | Delay = cost; promised-vs-delivered spine | Press, permits/C of O, utility energisation notices, satellite/permit cadence (modeled) | Monthly during construction | Planned dates kept as separate vintage |
| `change_orders_delays` (P1) | Owner ↔ GC · change orders / claims | USD, days, cause if public | Overrun allocation | Public-owner records, litigation, SEC if material | Per event | Private jobs: usually undisclosed |
| `safety_record` (P1) | GC/subs · OSHA inspections, incidents, EMR if public | Citations, fines USD, fatality/injury events | Insurability, PLA/union politics, repeat-offender signal | OSHA establishment search, press | Quarterly during construction | — |
| `construction_workforce` (P0) | GC/subs/unions · employment | Peak + total construction jobs, local-hire %, wage floors, PLA yes/no | Incentive compliance + community verdict | Incentive filings, hearing testimony, union press, GC announcements | At peak; at completion | Promised vs delivered separate assertions (Kenilworth rule) |
| `temporary_services` (P2) | Providers: temp power, crane, concrete batch, site security, waste | Actor per service | Local economic footprint | Permits, self-publication | Opportunistic | — |

**Misses:** *electrical and mechanical subs* (the scarce capacity), *precast/steel fabricators* (factory actors, not site actors), *testing agency* (concrete/steel QA), *special inspector*, *crane/heavy-haul contractor* (generator/transformer moves need road permits — public), *site security and temp-power providers*.

---

## 8. Stage 6 — Equipment OEM supply chain

**Gate question:** Whose machines are in the building, who integrated them, who warranties them, and what is the refresh/replacement chain?
**Commercial lens:** OEM installed base = future service revenue and lock-in. Generator/UPS/cooling vendors per site are almost never recorded (GAP_AUDIT #8) yet every OEM publishes case studies.

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `equipment_packages[]` (P0) | One row per system: generators, UPS, batteries, switchgear, transformers, chillers/CRAC/CRAH, cooling towers, CDU/liquid cooling, racks, busway, BMS/EPMS, fire suppression, fuel storage/polishing | OEM actor, integrator/installer actor, model/count/capacity (MW, kVA, tons), value USD if disclosed, delivery/install dates | Installed-base map; warranty/service chain root | OEM case studies (Vertiv/Schneider/Caterpillar/Cummins pattern), air permits (generator make/model/hp often listed), planning submissions, trade press | At procurement/install | Air permit is the verified backdoor for generator OEM + count + fuel |
| `oem_vs_integrator` (P1) | OEM vs packager/integrator (e.g. E-Finity-type) | Role split per package | Who actually warranties/ services | Case studies, service announcements | Once | — |
| `long_lead_procurement` (P1) | Owner/GC → OEM · early procurement / owner-furnished equipment | Order date, lead time months, OFE vs CFE | Schedule risk sits here; OFE shifts risk to owner | Press, earnings calls (OEM backlog), trade press | Per package | Modeled from OEM lead-time reporting, label modeled |
| `gpu_it_supply_chain` (P1) | Chip OEM → server OEM/integrator → tenant/operator · IT procurement | GPU type/count if disclosed, server vendor, lessor if financed | AI capacity truth vs MW marketing; lessor = hidden creditor | Tenant/operator press, SEC (neocloud filings), trade press | Per deployment phase | Count usually undisclosed — record chip generation if sourced |
| `warranty_terms` (P2) | OEM → owner · warranty | Years per system, extended service agreement yes/no | Service revenue timing | OEM publications | Once | Rarely public |
| `spare_parts_strategy` (P2) | Owner/operator · spares programme | On-site spares scope | Uptime credibility | Operator publications | Opportunistic | — |

**Misses:** *packager/integrator* between OEM and site, *battery OEM + recycler* (lithium/VRLA lifecycle), *fuel supplier* (diesel contracts, polishing), *transformer/switchgear factory* (lead-time bottleneck actor), *GPU lessor / IT equipment financier*, *liquid-cooling coolant supplier*.

---

## 9. Stage 7 — Utility / interconnection / fiber / water-wastewater

**Gate question:** Who supplies power, water, and connectivity, on what queue position, tariff, and curtailment terms — and who paid for the upgrades?
**Commercial lens:** Power is the product. Queue position and contract demand decide whether announced MW ever energise (GAP_AUDIT #11: unknown for all sites).

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `serving_utility_substation` (P0) | Electric utility, substation/feeder · service agreement | Utility actor, substation name, voltage kV, capacity MW | Single point of failure + expansion headroom | Planning submissions, utility filings, press | Once; on upgrade | — |
| `interconnection_request` (P0) | Developer → utility/RTO (PJM in NJ) · interconnection / large-load request | Queue position/ID, requested MW, study stage, requested vs approved MW, dates | Queue position = real schedule; speculative queue entries distort market | PJM queue, utility large-load process filings, NJBPU dockets | Quarterly until energised | Large-load (load, not generation) queues often non-public — record request existence from testimony |
| `contract_demand_tariff` (P0) | Utility ↔ customer · tariff / special contract | Contract demand MW, rate class, $/kW-month demand charge, minimum bill / ramp schedule, term | Opex truth; ramp obligations punish slow tenant fill | NJBPU tariff sheets + special-contract filings, hearing testimony | At agreement; annual | Special contracts often confidential — tariff class + demand still collectable |
| `upgrade_cost_allocation` (P0) | Utility / customer / ratepayers · facilities agreement | USD per party, assets built, ownership | Who pays decides political viability | BPU dockets, utility capex filings, testimony | At agreement | Both sides' figures side-by-side |
| `generation_procurement` (P1) | PPA seller / REC supplier → operator · PPA/REC | MW/MWh, term, price if public, renewable % claimed vs matched | ESG claims audit; price hedge | Press, SEC, REC registries (PJM-GATS), sustainability reports | Annual | Price usually undisclosed |
| `onsite_generation_storage` (P1) | Owner/operator · fuel cells, turbines, solar, BESS | MW/MWh, fuel, permit status, islanding capability | Behind-meter strategy; air-permit exposure | Air permits, press (Bloom/E-Finity pattern at Vineland) | At install; annual | — |
| `backup_fleet_permit` (P0) | Operator · air permit for generators | Count, MW total, fuel, permitted hours, testing regime | Community/noise/air litigation root | NJDEP air permits, EPA records | Annual | — |
| `fiber_carriers` (P0) | Carriers / dark-fiber providers · IRU / lit services | Carrier actors, route diversity, conduit count, latency claims | Connectivity is second product; carrier count = colo value | Carrier press releases, facility spec sheets, planning submissions (conduit plans) | Annual | Carrier names often on spec sheet even when terms undisclosed |
| `water_supply` (P0) | Water authority/utility → operator · water service agreement | Source, contracted MGD, actual MGD if published, rate | Water is permitting + community risk | Water authority minutes, NJDEP water allocation permits, planning submissions | Annual | Contracted vs actual separate |
| `wastewater_discharge` (P1) | Operator → sewer authority · discharge / pretreatment permit | MGD, permit no., limits (temp, chemicals from cooling) | Cooling chemistry compliance | NJDEP discharge permits, authority records | Annual | — |
| `curtailment_flexibility` (P1) | Utility/RTO ↔ operator · demand response / curtailment commitment | MW curtailable, notice, compensation | Grid-politics currency; new large-load tariffs require it | BPU filings, press, programme enrolment lists | Annual | — |

**Misses:** *RTO (PJM)* as actor separate from utility, *interconnection study consultant*, *utility account manager / economic-development team*, *dark-fiber IRU holder vs lit carrier*, *water/wastewater authority* as distinct political actor, *energy broker / REC aggregator / curtailment aggregator*, *fuel (gas/diesel) supplier + pipeline lateral builder*.

---

## 10. Stage 8 — Commissioning

**Gate question:** Who proved the building works, to what script, witnessed by whom, and when did power actually flow?
**Commercial lens:** Commissioning agent is named for 0 facilities (GAP_AUDIT #5) — yet Cx sign-off gates tenant rent commencement and lender conversion. Energisation date, not ribbon-cutting, starts revenue.

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `cx_agent` (P0) | Commissioning agent (independent vs GC-hired) · Cx contract | Actor, independence, scope | Independence = credibility of every performance claim | Cx firm case studies, job postings, trade press, Uptime certification records | At Cx start | Currently undisclosed everywhere — searched-undisclosed with recipes tried is the honest P0 state; re-search at energisation +6mo (case studies lag) |
| `cx_scope_levels` (P1) | Cx agent · FAT/SAT/IST/OST levels performed | Levels completed, dates | IST (integrated systems test) is the real gate | Cx publications, operator announcements | Per phase | — |
| `first_power_energisation` (P0) | Utility → facility · energisation event | Date, MW block energised, phased blocks schedule | Revenue + promised-vs-delivered MW | Utility/operator press, BPU filings, tenant announcements | Per block | Modeled from tenant move-in if needed, label modeled |
| `utility_acceptance_tests` (P2) | Utility witness · acceptance testing | Date, outcome | — | Testimony, Cx publications | Once | Rarely public |
| `c_of_o` (P0) | Municipality → owner · certificate of occupancy (temp/final, per phase) | Date, phase, conditions | Legal occupancy; tax assessment trigger | Construction office records | Per phase | — |
| `punchlist_warranty_start` (P2) | GC → owner · substantial completion | Date, warranty start per system | Warranty clock root for Stage 11 | Press, public-owner records | Once | — |

**Misses:** *NETA testing firm* (electrical acceptance), *TAB contractor* (testing/adjusting/balancing), *fire-alarm/sprinkler acceptance witness (fire marshal)*, *tenant's own Cx witness* (hyperscalers re-commission), *insurer's engineer sign-off (FM Global)*.

---

## 11. Stage 9 — Anchor tenants / contracts

**Gate question:** Who committed to pay for capacity, how much, how long, and what happens if they leave?
**Commercial lens:** Anchor contract is the asset. Vineland model: Microsoft–Nebius $17.4B/5yr, to $19.4B — one contract reprices the whole facility. $/kW-month and term are the two numbers that matter (GAP_AUDIT #2).

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `anchor_tenant[]` (P0) | Tenant ↔ landlord/operator · lease / capacity contract / MSA | Actor, MW committed, $/kW-month or total USD, term years, start/rent-commencement date, expansion/termination options | Revenue certainty; valuation basis | SEC filings (8-K material contracts, 10-K customer concentration), press releases both sides, earnings calls | At signing; quarterly check for amendments | Tenant often unnamed ("hyperscale customer") — record anonymised descriptor + MW/$ as reported; never guess identity |
| `prelease_vs_spec` (P0) | Developer · leasing strategy | % pre-leased at groundbreak / at delivery | Spec risk quantification | Press, lender/rating reports | At groundbreak/delivery | — |
| `tenant_credit_guarantee` (P1) | Parent guarantor · guaranty | Actor | Contract value depends on covenant | SEC filings | At signing | — |
| `lease_structure` (P1) | Parties · triple-net / gross / powered-shell / turnkey / colocation MSA | Enum, who pays power/opex/tax pass-throughs | Determines who bears energy-price risk | Filings, spec sheets, broker reports | At signing | — |
| `sla_regime` (P1) | Operator → tenant · SLA | Uptime %, service credits, termination rights if public | Penalty exposure | MSA exhibits in SEC filings, marketing | At signing | — |
| `tenant_fitout_contractor` (P1) | Tenant's GC/integrator · fit-out contract | Actor, USD if disclosed | Second construction economy inside the shell | Self-publication, permits (tenant fit-out permits) | Per fit-out | — |
| `customer_concentration` (P1) | Operator · revenue disclosure | Top customer % revenue | Single-tenant fragility | 10-K/10-Q | Quarterly (public operators) | — |
| `broker_leasing_agent` (P2) | Leasing broker · agency agreement | Actor | Broker repeats; commission economics | Broker press releases | At signing | — |

**Misses:** *leasing broker*, *tenant's fit-out GC and low-voltage contractor*, *GPU/cloud reseller between operator and end customer* (neocloud layer), *tenant guarantor*, *landlord's lender consent* (lease subordination — lender is silent party to every anchor lease).

---

## 12. Stage 10 — Operations

**Gate question:** Who runs it day-to-day, with how many people, at what measured performance?
**Commercial lens:** Operator identity + headcount + metered PUE/WUE separate real facilities from announcements. Spec-sheet performance is marketing (GAP_AUDIT #12).

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `operating_entity` (P0) | Operator (in-house vs third-party) · operating agreement | Actor, model enum, contract term if outsourced | Who is accountable for uptime | Operator press, job postings, permits (operator of record) | Annual | NJ-10 model documented for all 10 — keep that standard |
| `occupancy_utilisation` (P0) | Operator · occupancy reporting | % leased, % energised/utilised MW vs nameplate | Announced vs real load | Earnings, rating reports, BPU load filings | Quarterly/annual | Utilised MW rarely disclosed — searched-undisclosed |
| `permanent_headcount` (P0) | Operator/tenants · employment | FTE by function (facilities tech, electrical/mechanical, network ops, security, management), shift model | Promised-vs-delivered jobs; incentive compliance | Incentive compliance filings, job postings (modeled), press, WARN notices (reductions) | Annual | Postings = modeled headcount, label it |
| `wage_bands` (P2) | Operator · job postings / incentive filings | USD/hr or salary bands by role | Job quality verdict | Postings, NJEDA compliance | Annual | — |
| `metered_performance` (P0) | Operator · metered actuals | PUE, WUE, load factor, renewable % (matched basis), water MGD actual — each with period | Spec vs actual gap | Sustainability reports, BPU/utility filings, EPA/NJDEP reports | Annual | Unpublished actuals = undisclosed finding, not spec-sheet substitution |
| `incidents_outages` (P1) | Operator · incident events | Date, duration, cause, SLA credits if public | Reliability truth | Press, tenant status pages, regulator filings | Per event | — |
| `security_model` (P2) | Security provider (in-house/contract) | Actor if outsourced | — | Postings, self-publication | Annual | — |

**Misses:** *third-party operator vs owner-operator distinction*, *staffing agency* supplying techs, *NOC provider* (often remote, different state), *property manager* (tax/lease admin) vs *facility operator* (technical) — different actors, often conflated.

---

## 13. Stage 11 — Maintenance vendors (after-build contracts)

**Gate question:** Who keeps it alive, system by system, under what term — the longest-lived contract economy in the lifecycle?
**Commercial lens:** 20–30 years of service contracts outlast construction. NJ-10 finding stands: vendor names/values undisclosed everywhere, in-house model + vendor-selection duties documented — that absence is the finding, and OEM service arms are the way in.

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `fm_contractor` (P0) | Facilities-management contractor or in-house team · FM agreement | Actor/model, term years, renewal dates, value USD | Single throat vs fragmented scopes | Operator publications, job postings ("vendor selection" duties), FM firm case studies | Annual; at renewal | Model documented even when vendor undisclosed (NJ-10 standard) |
| `service_contracts[]` (P0) | One row each: generator service + fuel, UPS/battery, chiller/cooling plant, switchgear testing, BMS/controls, fire systems, security guarding, cleaning, landscaping/snow, waste, elevator, roofing, water treatment, diesel polishing, IR thermography | Provider actor, scope, term, value USD (recorded even when undisclosed), start/renewal dates | Installed-base service map; renewal dates = sales intelligence | OEM service-arm case studies, provider self-publication, public-owner procurement awards, permit-required test records (fire/generator) | Annual sweep; per renewal | Provider undisclosed expected; scope existence inferred from equipment list = modeled, label it |
| `oem_service_attach` (P1) | OEM service arm vs third-party maintainer | Per system: OEM / independent / in-house | Lock-in measurement | OEM publications | Annual | — |
| `refresh_cycle_owner` (P1) | Tenant vs operator · GPU/IT refresh, battery replacement, UPS capacitor/fan programmes | Owner actor, cycle years | Capex recurrence; battery replacement = waste stream | Operator/tenant publications | Annual | — |
| `major_repairs_replacements[]` (P1) | Contractor · capital repair events | System, actor, USD, date | Mid-life capex truth | Permits (replacement generators/chillers need permits), press | Per event | Permit trail is verified source |
| `sla_penalties_paid` (P2) | Operator → tenant | USD credits | Performance cost | SEC if material | Annual | Rarely public |

**Misses:** *OEM service arms as separate actors from OEM sales*, *independent maintainers* (Etzel-type scope holders), *water-treatment chemical provider*, *fuel polishing/testing firm*, *battery recycler at replacement*, *roofing/warranty inspector*, *snow/landscaping/cleaning/guard firms* (local-economy footprint, public in procurement records when owner is public).

---

## 14. Stage 12 — Workforce / unions

**Gate question:** Whose labour built and runs it, under what agreements, trained by whom, and did promised jobs materialise?
**Commercial lens:** PLA/union status decides cost, schedule, and political support. Workforce truth (promised vs delivered) is where incentive deals are judged (GAP_AUDIT #9).

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `pla_cba_status` (P0) | Owner/GC ↔ building trades council · project labor agreement | Yes/no, signatory unions, date | Cost + political support trade | Union press, hearing testimony, incentive conditions | At construction start | — |
| `union_locals[]` (P1) | Each local (electrical IBEW, operating engineers, ironworkers, laborers…) · labour supply | Local no., trade, headcount if public | Registry of labour actors per market | Union publications, press | Per phase | — |
| `apprenticeship_training` (P1) | Training sponsor (union JATC, community college, operator academy) · programme | Actor, cohort size, completion | Pipeline credibility | Programme press, NJEDA compliance | Annual | — |
| `jobs_promised_vs_delivered` (P0) | Sponsor → awarding body · incentive job conditions | Promised FTE (construction/permanent, wage floor) vs delivered FTE per year, each sourced | Clawback trigger; public verdict | NJEDA award + annual compliance/certification, press, postings (modeled) | Annual | Conflicts side-by-side, never averaged (Kenilworth) |
| `local_hire_diversity` (P2) | GC/operator · hiring commitments | % local, MWBE/DBE % if conditioned | CBA/incentive compliance | Compliance filings | Annual | — |
| `labor_disputes_stoppages` (P1) | Union ↔ contractor · dispute events | Date, trade, duration | Schedule risk | Press, NLRB records | Per event | — |
| `workforce_transition_events` (P1) | Operator · layoffs / WARN notices / insourcing-outsourcing flips | Date, FTE affected | Early signal of tenant/operator change | NJ WARN listings, press | Per event | — |

**Misses:** *building-trades council as political actor* (supporter at hearings), *JATC training sponsor*, *staffing agency*, *community-college workforce partner named in incentive deals*, *prevailing-wage compliance auditor*.

---

## 15. Stage 13 — Ownership transfers / refinancing; Stage 14 — Expansion; Stage 15 — End of life

### 15.1 Transfers & financial life after opening
**Gate:** Who owns it now, what did they pay, what debt sits on it, what tax is actually paid?
**Lens:** Transfer price vs build cost = value creation (buy $125M → worth? — GAP_AUDIT #13). This is where the atlas becomes investment intelligence.

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `sale_events[]` (P0) | Seller → buyer · PSA/deed | Price USD, $/MW, $/sq ft, cap rate if public, close date, broker | Value creation; comp set | Deeds, SEC, press, broker announcements | Per event | Entity-sale (SPV shares) may leave no deed — check SEC/press |
| `refinancing_events[]` (P0) | Borrower ↔ lender · refi | USD, rate, maturity, cash-out amount | Cash-out = equity extracted; maturity = next event | County mortgage records, SEC, rating reports | Per event | — |
| `lease_events[]` (P0) | Tenant ↔ landlord · renewal/expansion/contraction/default/termination | MW delta, term, date | Revenue durability | SEC, press, earnings | Per event | — |
| `tax_actually_paid[]` (P1) | Owner → municipality/county/school · tax/PILOT payments | USD per year vs abated amount | Fiscal verdict vs promise | Municipal tax records, PILOT financial agreements, assessor | Annual | — |
| `incentive_compliance_events[]` (P0) | Recipient ↔ NJEDA/body · annual certification, clawback, recapture | Status, USD clawed if any | Contingent liability realised | NJEDA minutes, compliance reports | Annual | — |
| `valuation_marks[]` (P2) | Appraiser / fund NAV marks | USD, date, basis | Private-market value path | Fund reports, appraisals in filings | Annual | — |
| `insurance_renewals_claims[]` (P2) | Carrier/broker · renewal, major claims | Premium direction, claim USD | Risk repricing signal | Broker publications, SEC | Annual | Mostly undisclosed |

**Misses:** *sales broker*, *appraiser*, *tax-appeal counsel + assessor* (annual adversarial pair), *fund manager / LP structure above SPV*, *loan servicer / special servicer* (CMBS distress actor), *receiver* if distressed.

### 15.2 Expansion / retrofit / densification
**Gate:** What changed physically and commercially, and who re-ran the lifecycle?
**Rule:** Each expansion phase re-enters at Stage 1–11 as a child phase record. Densification/AI conversion is a new construction economy inside an old shell.

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `phase_register[]` (P0) | Phase identity, parent facility | Phase name, MW, sq ft, status, stage | Prevents double-counting (atlas `additive` flag logic) | All stage sources | Continuous | — |
| `densification_conversion` (P1) | Owner/tenant, new GC/trades · retrofit contract | kW/rack before→after, cooling conversion, USD, dates | AI conversion capex wave | Permits, OEM case studies, press | Per event | — |
| `capacity_upgrades_utility` (P1) | Utility ↔ customer · service upgrade | MW delta, USD, queue re-entry | Power headroom truth | BPU filings, permits | Per event | — |
| `adjacent_land_acquisition` (P1) | Buyer → neighbour · deed/option | Acres, USD, date | Expansion intent signal before announcement | County deeds | Quarterly deed sweep around known sites | — |

### 15.3 Decommissioning / scrap / remediation / final handler
**Gate:** How does its life end, who is obligated to pay, who physically removes it, and who signs the last manifest?
**Lens:** No facility in any dataset has a recorded end-of-life chain (GAP_AUDIT #14). Obligations must be captured at approval, decades before use — bond, removal conditions, remediation duty. The final actor on the record is a named scrap/recycling/remediation firm, not "closed".

| Field | Entity / role · contract/event | Value + unit + date | Why | Where | Cadence | Undisclosed |
|---|---|---|---|---|---|---|
| `decommissioning_obligations` (P0, capture at approval) | Owner ↔ municipality · bond / removal condition / escrow | Bond USD, issuer/surety, trigger, restoration standard | Who pays if owner walks away | Board resolution conditions, PILOT/redevelopment agreements | At approval; review at transfer | Absence of obligation is itself a P0 finding |
| `closure_announcement` (P0) | Operator/owner · closure decision | Date, reason stated, FTE affected, tenant migration | Start of end-of-life chain | Press, WARN, SEC | Per event | — |
| `equipment_resale_scrap_chain[]` (P1) | Seller → reseller/scrap dealer → smelter/recycler · asset sale | System, buyer actor, USD, date (generators, UPS, switchgear, copper, racks, GPUs) | Residual value; where machines go next | Auction listings (e.g. industrial auctions), reseller publications, press | Per event | — |
| `ewaste_battery_disposal[]` (P1) | Generator (operator) → transporter → R2/e-Stewards recycler · hazardous/e-waste manifest | Material, tonnes, recycler actor, manifest dates | Legal final-handler chain; battery lead/lithium liability | EPA/NJDEP manifest records, recycler publications | Per event | Manifest signer = final handler candidate |
| `fuel_chemical_removal` (P1) | Environmental contractor · tank closure / fuel removal | Gallons, contractor, NJDEP closure approval | Contamination prevention | NJDEP tank records | Per event | — |
| `site_remediation` (P0) | Responsible party, LSRP, remediation contractor · cleanup | Contaminants, cost USD, who paid, NFA/RAO date (NJ Response Action Outcome) | Liability tail; who paid is the story | NJDEP Site Remediation / DataMiner | Per event | — |
| `building_outcome` (P0) | Owner/buyer · repurposing / demolition | Outcome enum: repurposed (to what), demolished, mothballed; demolition contractor; date | Land's next life; demolition is a contract economy | Demolition permits, press, deeds | Per event | — |
| `workforce_transition` (P1) | Operator, unions, state rapid-response · transition programme | FTE, retraining actor, severance if public | Human end of lifecycle | WARN, press, union publications | Per event | — |
| `final_handler` (P0) | Last actor on record: remediation contractor / scrap dealer / recycler / demolition GC | Actor + last dated event | Closes the who-created→who-handled chain | Synthesis of above | At closure | Facility record cannot be marked `closed` without it or searched-undisclosed |

**Misses:** *industrial auctioneer / asset reseller*, *scrap dealer and smelter*, *R2 recycler + manifest transporter*, *tank-closure contractor*, *demolition GC + asbestos/lead abatement contractor*, *LSRP certifying final cleanup*, *surety holding the removal bond* (may become payer of last resort).

---

## 16. Data model local Ciel can implement

Relational core (SQLite/Postgres) or equivalent JSON collections. Assertions are append-only; corrections are new assertions superseding old ones, never edits.

### 16.1 Tables

```sql
facility(facility_id PK, canonical_name, status, -- announced|entitlement|construction|commissioning|operating|expanding|mothballed|decommissioning|closed
         municipality, county, state, lat, lon, loc_precision, additive BOOL, created_at)
facility_alias(alias_id PK, facility_id FK, alias, alias_type, -- codename|former|permit_name|marketing
               source_id FK)
phase(phase_id PK, facility_id FK, phase_name, status, current_stage, mw_nameplate, mw_basis)
parcel(parcel_id PK, facility_id FK, block_lot_or_apn, acres, county)
actor(actor_id PK, legal_name, actor_type, -- company|person|government|union|utility|fund|law_firm|oem|contractor
      parent_actor_id FK NULL, hq_jurisdiction, website, identifiers JSON) -- SEC CIK, NJ entity id, etc.
actor_alias(actor_id FK, alias, PK(actor_id, alias))
actor_role(role_id PK, actor_id FK, facility_id FK, phase_id FK NULL, role, -- originator|owner|operator|tenant|gc|trade_electrical|oem_generator|lender|insurer|broker|counsel_developer|...
           stage, start_date, end_date, source_id FK, confidence)
contract(contract_id PK, facility_id FK, phase_id FK NULL, contract_type, -- land_psa|option|construction_prime|trade_package|equipment|lease_anchor|ppa|pilot|incentive|loan|insurance|fm|service|brokerage|cba|pla
         payer_actor_id FK, payee_actor_id FK, value_usd NULL, value_basis, -- lump|per_kw_month|annual|total_term
         signed_date, start_date, end_date, term_months, status, source_id FK, confidence)
event(event_id PK, facility_id FK, phase_id FK NULL, event_type, -- announcement|land_close|rezoning|permit_filed|permit_approved|hearing|groundbreak|energisation|c_of_o|sale|refi|closure|final_handler
      event_date, actor_id FK NULL, description, source_id FK, confidence)
assertion(assertion_id PK, facility_id FK, phase_id FK NULL, field_key, value_num NULL, value_text NULL,
          unit NULL, scope_basis NULL, value_date NULL, actor_id FK NULL, contract_id FK NULL, event_id FK NULL,
          source_id FK, confidence, conflict_group_id NULL, supersedes_assertion_id FK NULL,
          undisclosed_reason NULL, searched_at NULL, next_recheck_at NULL, observed_at)
source(source_id PK, url, title, publisher, published_at, accessed_at, source_tier, quote_or_locator, archived_copy_path NULL)
permit(permit_id PK, facility_id FK, permit_type, permit_no, deciding_body_actor_id FK, filed_date, decided_date, outcome, conditions JSON)
case_register(case_id PK, facility_id FK, case_name, court, docket_no, claims, status, filed_date, resolved_date)
incentive(incentive_id PK, facility_id FK, programme, awarding_actor_id FK, amount_usd, awarded_date,
          conditions JSON, clawback_terms, compliance_status, contract_id FK NULL)
interconnection(interconnection_id PK, facility_id FK, utility_actor_id FK, rto, queue_id, requested_mw,
                approved_mw, contract_demand_mw, tariff_class, stage, requested_date, energised_date)
equipment_asset(asset_id PK, facility_id FK, phase_id FK NULL, system, oem_actor_id FK, integrator_actor_id FK NULL,
                model, count, capacity_value, capacity_unit, installed_date, warranty_end_date, status) -- active|replaced|resold|scrapped
lease(lease_id PK, facility_id FK, tenant_actor_id FK NULL, tenant_descriptor, mw_committed, usd_per_kw_month NULL,
      total_value_usd NULL, term_months, rent_commencement_date, options JSON, contract_id FK)
```

### 16.2 Relationships & keys

- `facility 1—n phase 1—n {contract, event, assertion, equipment_asset, lease}`; facility-level assertions have `phase_id NULL`.
- `actor 1—n actor_role n—1 facility` — the registry is a view: `SELECT actor, role, COUNT(DISTINCT facility), SUM(contract.value_usd) … GROUP BY actor, role`. Disclosed-$ totals must carry coverage note (sum of disclosed only, n disclosed / n total).
- `contract` always has payer + payee (either may be `actor = undisclosed` sentinel with reason). Money without direction is not stored.
- `assertion.source_id` NOT NULL except `confidence = undisclosed` rows, which instead require `searched_at` + recipes tried (store in `source` as search-log entry or `assertion.search_log`).
- `conflict_group_id` groups assertions with same `(facility, field_key)` and incompatible values; UI renders group side-by-side.
- Actor resolution: match on legal name → alias → identifiers (CIK, NJ entity ID, domain). Never merge on fuzzy name alone; queue for human only if P0 actor. (Atlas lesson: proximity-only matching for NJ-110 was tested and rejected as misattribution — same rule for actors.)
- MW assertions require `scope_basis ∈ {critical_it, utility, gross, generator_backup}`; capex requires `{shell, shell_fitout, total_incl_it, ordinance_project_cost}`. Reject inserts without basis.
- Stage advancement: `phase.current_stage` changes only when a qualifying `event` exists (e.g. `energisation` → operations). Press tense never advances stage.

### 16.3 Example (conflict-preserving)

```json
{"facility":"CoreWeave NEST 11 (Kenilworth)","field_key":"capacity.mw",
 "assertions":[
  {"value":40,"unit":"MW","scope_basis":"planned_load","confidence":"reported","source":"CoreWeave"},
  {"value":250,"unit":"MW","scope_basis":"campus_press","confidence":"reported","source":"press figure"}],
 "conflict_group":"nest11-mw","resolution":"none — displayed side-by-side"}
```

---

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

