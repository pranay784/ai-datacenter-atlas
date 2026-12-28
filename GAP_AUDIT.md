# Gap Audit — what an analyst would ask that we cannot yet answer

Cut: 27 Dec 2026 (refreshed 28 Dec 2026 after Part 3). Scored against `RESEARCH_BRIEF.md` (14 sections).
Method: field-by-field inspection of `data.js` (33 campuses), `nj.js` (10 NJ projects),
`njresearch.js` (§§5/6/9 + new §§1/4/7/8/11), `njfacilities.js` (110 NJ facilities).

## Coverage scores (measured)

| Dataset | Named GC/builder | Disclosed cost | Land chain | Originator | Design team | Maintenance | Legal |
|---|---|---|---|---|---|---|---|
| 33 global campuses | 33/33 `gc` field (text, often modeled) | 33/33 headline capex (`inv`, scope varies) | 33/33 text | 0/33 structured (`origin` is only a pointer to the land record) | 0/33 structured | 0/33 | 33/33 narrative `legal` (avg 423 chars, 144–720) |
| NJ-10 projects | 2/10 in dossier; +named builders in research for QTS/DataOne/IronMtn/DigitalRealty | 2/10 in dossier; research adds priced lines for 6/10 | 6/10 detailed | 10/10 (Dec 2026 sprint) | 3/10 named (Highland, NEP partners, Ostergaard review) | 10/10 model documented | 10/10 (Vineland deep; others "none found") |
| NJ-110 register | 25/110 (dossier-matched rows) | 0/110 disclosed cost (MW only on 59/110) | 0/110 structured | 25/110 (via dossier match) | 0/110 | 25/110 deep fields + narrative `opsNote` on 85/110 | 25/110 deep fields + narrative `opsNote` on 85/110 |

All 33 campuses also carry `anchor` 33/33 and `cx` 33/33 (commissioning agent text = "undisclosed by name"); NJ-110 carries `researchStatus` 110/110 — 25 deep-researched, 35 operator-noted, 50 public-record noted, 0 register-only — with `cx` recorded as undisclosed for all 110.

## Key details a builder/analyst spots missing (prioritised)

1. **Whose idea / sponsor** — now researched for NJ-10 (Onyx→CoreWeave; Ruga/NEP→DataOne;
   DuPont Fabros→QTS; IO→Iron Mountain; Switch&Data→Equinix; Digital Realty 2008 buy;
   Brookfield/Cyxtera→Centersquare). NJ-110: 25 dossiers-matched rows inherit origin; 85 carry
   narrative public-record notes. Still missing as a structured field for the 33 campuses.
2. **Anchor tenant contracts** — found for Vineland (Microsoft–Nebius $17.4B/5yr, to $19.4B).
   Missing elsewhere: who pre-leased what, at what $/kW, term.
3. **Design team & delivery model** — named only where firms self-publish (Highland/
   Digital Realty; Bala/E-Finity at Vineland). Architects/GCs of record missing for most.
4. **Trade-package contracts** — the $ split by trade (electrical, mechanical, civil…) exists
   for almost nothing. GC headline numbers hide this. Biggest commercial-intelligence gap.
5. **Commissioning agent** — named for 0 facilities. Energisation dates mostly modelled.
6. **Lenders & debt terms** — acquisition finance found (QTS revolver 2016; CyrusOne forward
   equity 2017) but construction-loan lenders/pricing largely undisclosed.
7. **Counsel & regulators by name** — hearing witnesses/officials partially known (Kenilworth);
   law firms for developer/town/plaintiffs not yet systematised.
8. **Equipment OEMs per site** — generators/UPS/cooling vendors rarely named (Etzel scope
   items are the exception). No per-site power-train vendor list.
9. **Workforce truth** — promised vs delivered jobs conflict (Kenilworth 1,500+/143 vs
   600/20–25) and are now shown side-by-side; delivered headcounts need post-opening checks.
10. **Noise / traffic / water studies** — the documents that decide hearings are referenced
    (Vineland noise litigation) but not yet collected as records.
11. **Interconnection queue & tariff terms** — utility named everywhere; queue position,
    contract demand and $/kW-month unknown for all sites.
12. **Actual performance** — PUE/WUE/load are spec-sheet values; metered actuals unpublished.
13. **Ownership transfers** — now traced for NJ-10 (see research layer). Missing for 33/110;
    this is where value creation (buy $125M → worth?) becomes visible.
14. **Decommissioning & end-of-life** — no facility in any dataset has a recorded end-of-life
    chain. N/A until first retirements, but obligations (bonds, removal) should be captured at approval.

## Conflicts surfaced by research (kept visible, not averaged)

- CoreWeave NEST 11: 40 MW planned load (CoreWeave) vs 250 MW campus press figure;
  $1.8B company investment vs $889.9M borough-ordinance project cost vs $1.2B 2024 lease release.
- CyrusOne NYM2: 6 MW critical IT (CyrusOne) vs 16 MW (third-party registers).
- Centersquare EWR3: 54.8 MW utility (spec sheet) vs 18 MW (campus brochure).
- T-Mobile Parsippany "40 MW": unconfirmed; EPA registry describes a switching/office facility;
  one tracker withdrew its listing (Nov 2026).

## Update — Dec 2026 backfill sprint

- 33 campuses: anchor (33/33, customers-evidenced + researched contracts for Rainier/Stargate/Hyperion/Colossus), cx field 33/33 (all undisclosed by name — recorded, not invented), legal populated 7/33 (Hyperion PSC/Evest, Colossus-1/2 Clean Air Act suits, Rainier contested approvals, Clonee moratorium context, Dalles water debate, QTS FAST-41).
- NJ-110: 25/110 rows operator-matched to deep NJ projects carry builder/tenant/legal/maintenance notes (company-token + proximity; proximity-only matching was tested and rejected as misattribution).
- Update 2 (same day): legal populated 14/33 (added Frontier TCEQ/VoltaGrid, Lordstown Ohio Supreme Court moratorium ruling, Saline consent-judgment tax fight, Port Washington settlement, Fairwater WI DNR+2026 suit, Prometheus Ohio tax exemption, The Dalles water-records suit/settlement, Dona Ana/Project Jupiter FERC pipeline + air-permit hold). NJ-110: all 110 now carry researchStatus (25 deep-researched / 85 register-only) + cx field (undisclosed by name).
- Update 3 (same day): legal 22/33 (added Prineville enterprise-zone expiry, Council Bluffs Iowa exemption dispute, Fairwater GA moratorium/ban + Title V, Google New Albany Ohio exemption, Ashburn SCC transmission-cost process, CoreWeave Denton delay/shareholder suit + moratorium, Lambda KC conversion/incentive withdrawal, Nebius Finland heat-recovery/city lease). NJ-110: 25 deep + 10 operator-noted (CoreSite/DataBank/Cologix/365 operator pages) + 75 register-only.
- Update 4 (same day): **legal 33/33 campuses** - closed the last 11 (Quincy water/Sales-tax/SEPA/air permit; Stargate Abilene TCEQ turbine/diesel dockets + Dec 2026 expansion hearing; Hamina Water Act/Tukes/EIA; Equinix Ashburn DEQ permits + Loudoun SPEX; Digital Realty Ashburn Title V 73370-13; CyrusOne DFW Fort Worth permits/moratorium + Jack County; Stargate UAE BIS export-control framework; Humain PIF/Nvidia programme (no permit record); Reliance Jamnagar SEZ S.O. 6845(E); Alibaba Zhangbei no dated permit record; Huawei Gui'an EIA/land-use/substation notices).
- NJ-110: 25 deep-researched + 35 operator-noted (previous 10: CoreSite/DataBank/Cologix/365; new 25: QTS, CyrusOne, Sentinel, H5, Evocative, NJFX, Continent 8, 11:11, Cogent, Csquare, Rackspace, OneNeck, Steadfast, Chirisa/Digital Fortress) + 50 register-only.
- Update 5 (batch 2, same day): **all 50 remaining register-only NJ rows upgraded** to `public-record noted (operator/filings/news, Dec 2026)` with an `opsNote` drawn from operator pages, SEC/bankruptcy filings, NJ BPU orders, court dockets and local news. Coverage is now **25 deep-researched + 85 public-record noted (35 operator-noted + 50 public-record noted) + 0 register-only**; 85/110 rows carry `opsNote`. Notable corrections recorded: Steel Orca (Ch. 7), Hammer/Open Data Centers (closed 2020), Convergence Center and Mapletree Leonia (no longer operating DCs), PSE&G Bridgewater (unconfirmed utility site), Verizon Wall / Jersey City / Newark / New Brunswick (network/tenant presence, not standalone campuses), Net2EZ and InterServer (tenants in QTS Piscataway / CoreSite NY2), Tellurian (legacy duplicate of Planet Networks), Comcast Moorestown (2023 sale-leaseback), Credit Suisse Plainsboro (tax court: legacy site being shuttered), BT Nutley (Radianz sold to TNS Feb 2026), Further conflicts kept: Credit Suisse Clifton 285k vs ~140k sq ft; LeFrak 1 MW vs 18 MW; BNY Mellon 8 vs 40 MW; NYSE Mahwah white-space figures; Prism 65 MW / Matrix 20 MW / Metrobloks 100 MW / Stalwart 150 MW unverified developer/register figures.
- Remaining: commissioning agents (0 named anywhere), structured legal/maintenance/tenant fields on the 85 non-dossier NJ rows (they carry narrative `opsNote`, not per-field records), trade-package $ splits, 33-campus deep lifecycle beyond legal/anchor/cx.

## Research order from here

1. NJ-10 trade packages + OEMs (§6 deepening) — contractor self-publication mining.
2. 33-campus originator + legal structured fields (extend `data.js` schema, then backfill).
3. NJ-110: builder/established-year/source tier tagging (accept sparse; label confidence).
4. Actor registry (§13) once §§1–9 data exists for ≥20 facilities.
5. Post-opening verification pass: promised vs delivered jobs, MW energised vs announced.
