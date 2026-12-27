# Data Center Intelligence — Master Data Collection Brief

**Operating principle:** we are an analysis team, not a directory. For every facility we must be
able to answer, from public sources: *whose idea was this, who paid, who built it, who worked on
it, who got each contract and how much, what the law did to it, who runs it now, who maintains it,
and how its life ends.* Every field below is collected **per facility**, each carrying
`value + date + source + confidence (verified / reported / modeled)`. "Undisclosed" is a recorded
finding, never a blank treated as zero.

---

## 1. Identity & origin — "whose idea was it?"

- [ ] Facility ID (stable), current name, codenames, former names, prior tenants of the building
- [ ] **Originator / sponsor:** the person or entity that first proposed the project (developer,
      corporate real-estate team, landowner initiative, government recruitment) — with the
      announcement/LOI date
- [ ] Ownership entity chain: parent → subsidiary → project SPV → JV partners with % shares
- [ ] Why here: stated selection drivers (latency, fiber landing, power availability/price,
      land, tax incentives, water, grid queue position) — attributed, not inferred silently
- [ ] Operator vs owner vs tenant (three different roles, recorded separately)

## 2. Land & site

- [ ] Parcel IDs, acreage, coordinates + precision class
- [ ] Prior use and prior owner; land assembler/broker; full transaction chain with **prices and dates**
- [ ] Zoning before/after, rezoning or redevelopment designation, variances sought/granted
- [ ] Environmental phase (brownfield remediation, wetlands, historic review) and who paid for it

## 3. Money in — capital stack & public money

- [ ] Total announced capex, and capex per MW (with scope basis: building only vs +equipment)
- [ ] Equity sources; debt (lender, amount, date); construction financing
- [ ] Tax credits/incentives: programme, amount, awarding body, vote/date, job/wage conditions,
      clawback terms, compliance status
- [ ] PILOT / tax abatement / tax-equivalence agreements: term, annual payments, % retained locally
- [ ] Utility-funded vs customer-funded infrastructure ($ split, who pays for the substation)

## 4. Design team (who drew it)

- [ ] Architect, structural engineer, mechanical/electrical engineer, civil engineer
- [ ] Commissioning agent (named at design stage), design-build vs design-bid-build, CM-at-risk
- [ ] Design standards cited (Tier level, LEED, etc.) and who certified

## 5. Permitting & legal — the complete paper trail

- [ ] Every application: site plan, building permit, air permit, water/wastewater, generator
      permits — filing date, deciding body, outcome, permit numbers
- [ ] Public hearings: date, body, notable testimony both sides
- [ ] **Litigation register per facility:** case name, court, docket no., plaintiffs, defendants,
      claims (nuisance, zoning, MLUL, Clean Air Act…), filings, rulings, settlements, current status
- [ ] Enforcement: fines/penalties assessed vs settled, consent orders, stop-work orders, cure deadlines
- [ ] Community benefits agreements: amount, duration, what they fund, approval vote
- [ ] Opposition actors (who organised, counsel) and supporter actors (chambers, unions, officials)
- [ ] Law firms/counsel for developer, municipality, plaintiffs (the legal chain is part of the record)

## 6. Construction — who built it, how many, for how much

- [ ] General contractor / construction manager (named) + **contract value** + award date + procurement route
- [ ] Trade packages, one row each: civil/earthwork, concrete, steel, envelope, electrical,
      mechanical/HVAC, plumbing, fire protection, controls/BMS, commissioning — contractor,
      **contract value**, tier (prime/sub), union or open-shop
- [ ] Equipment packages: generators, UPS, switchgear, chillers/CRAC, cooling plant, racks,
      busway — OEM/supplier and value where disclosed
- [ ] Workforce: construction jobs (peak and total), permanent jobs promised vs delivered, FTE by
      role, local-hire %, wage floors, training/apprenticeship programmes
- [ ] Schedule milestones with dates: land close, groundbreak, topping-out, energisation,
      phased occupancy, certificate of occupancy; delays and change orders where public
- [ ] Safety record: OSHA actions/incidents on site where public

## 7. Commissioning & handover

- [ ] Commissioning agent + scope (FAT/SAT/IST/OST), who witnessed, dates
- [ ] First power date, phased energisation blocks, utility acceptance tests

## 8. Operations — who runs it now

- [ ] Operating entity (in-house team or operator), tenants (named where disclosed), occupancy
- [ ] Permanent headcount by function: facility technicians, electrical/mechanical, network ops,
      security, management; shift model; wage bands from postings/filings
- [ ] Actual performance where published: PUE, WUE, load factor, renewable %, water source/volume

## 9. Maintenance & after-build contracts — who works on it after it's built

- [ ] Facilities-management contractor (in-house vs outsourced), contract term/renewal where public
- [ ] Specialist service contracts, one row each: generator service & fuel, UPS/battery maintenance,
      chiller/cooling-plant maintenance, switchgear testing, BMS/controls, fire systems,
      security guarding, cleaning, landscaping/snow, waste, elevator, roofing —
      **provider, scope, term, value (recorded even when value = undisclosed)**
- [ ] Spare-parts and refurbishment programmes; GPU/IT refresh cycle owner (tenant vs operator)
- [ ] Service-level regime where public (uptime SLA, penalties)

## 10. Power & water in operation

- [ ] Serving utility, tariff/rate class, demand and contract-demand terms, large-load obligations
- [ ] Generation procurement: PPA/REC volumes, on-site generation (fuel cells, turbines, solar, BESS)
- [ ] Backup fleet: count, fuel, permit status, runtime logging where public
- [ ] Water: source, annual volume, discharge permit, curtailment/flexibility commitments

## 11. Ownership transfers & financial life after opening

- [ ] Sales/refinancings: buyer, seller, price, date, cap rate where public
- [ ] Lease events: tenant renewals, expansions, contractions, defaults
- [ ] Tax actually paid year by year vs abated; incentive compliance/clawback events

## 12. Expansion, retrofit & end of life — the last worker to leave

- [ ] Each expansion phase re-enters this brief at §2–§9 (phases are loops, not footnotes)
- [ ] Densification / AI conversion: who reconverts, new GC/trades, new contracts
- [ ] Decommissioning: plan obligations, equipment resale/scrap chain, site remediation,
      repurposing outcome, workforce transition — **the final actor on the record**

## 13. Actor registry (cross-facility)

Every organisation/person above also gets a registry row: legal name + variants, role(s),
facilities touched, total disclosed contract value, jurisdictions. This is what turns 10 facility
pages into market intelligence ("DPR has built X MW in NJ; Etzel holds Y maintenance scope").

## 14. Evidence standard

- Primary first: company filings/pages, NJEDA/borough/court records, dockets, permits.
  Trade press second. Tracker estimates last, always labelled modeled.
- Conflicting published figures are stored side-by-side with their sources (never averaged away).
- Every record is date-stamped; a facility's stage advances only on evidence (`lifeCurrent`).

---

## Collection status for the current NJ-10 (Dec 2026 cut)

| Section | Status |
|---|---|
| 1 Originator/idea | Done for NJ-10 (Dec 2026 sprint); missing for 33 + 110 — see GAP_AUDIT.md |
| 2 Land chain | Have (dossier) |
| 3 Capital stack & incentives | Partial (credits/financing priced; lenders/debt terms missing) |
| 4 Design team | Partial (Highland/Digital Realty; Bala/E-Finity/NEP at Vineland; Ostergaard review at Kenilworth) |
| 5 Permitting & legal | Have for Vineland/Kenilworth; partial elsewhere |
| 6 Construction contracts & workforce | Partial (GCs often unnamed; trade packages mostly missing) |
| 7 Commissioning | Agent named for 0 facilities (undisclosed); energisation facts recorded where documented |
| 8 Operations & staffing | Partial + anchor tenant contract found for Vineland (Microsoft–Nebius .4B) |
| 9 Maintenance contracts | Partial (Dec 2026 sprint: in-house ops model + vendor-selection duties documented for all 10; vendor names/values undisclosed everywhere — that absence is the finding) |
| 10 Power/water operations | Partial |
| 11 Transfers & financial life | Done for NJ-10 chains (prices/dates); missing for 33 + 110 |
| 12 Expansion/end-of-life | Partial (life tracker stages only) |
| 13 Actor registry | **To build from §§3–9 data** |

**Next collection sprint (in order):** §9 maintenance/service contracts → §1 originator →
§4 design team → §6 trade packages with values → §11 ownership transfers → build §13 registry.
