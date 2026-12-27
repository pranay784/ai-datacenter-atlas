/* =========================================================================
   NJ DEEP RESEARCH — builder, workforce, contracts & legal record
   for the ten named New Jersey projects in nj.js. Cut: 27 Dec 2026.
   Every entry carries the confidence the public record supports.
   "undisclosed" means searched and not found in public sources — not zero.
   ========================================================================= */
window.NJ_RESEARCH = {
  asOf: "27 Dec 2026",
  note: "Public-record research only. GC and subcontract amounts are rarely disclosed; where a figure could not be verified it is labelled reported or left undisclosed rather than estimated.",
  projects: {
    "CoreWeave NEST 11": {
      builder: "CoreWeave, self-developing (affiliate CW NEST Tenant LLC / CW Grosbeaks Nest Urban Renewal LLC). No GC named in any public source found. Power work: CoreWeave-funded substation build with PSE&G.",
      workforce: "Company: 1,500+ union construction jobs and 143 permanent jobs at >=$79,000 (median $86,614). Borough ordinance finding: 600 construction jobs and 20-25 permanent jobs. Both figures are published; they do not reconcile — shown side by side, not averaged.",
      contracts: [
        { who: "NJEDA → CoreWeave", what: "Next New Jersey Program–AI tax credit, first award under the $500M programme (board vote 11-0, 12 Nov 2025)", amount: "$250M over 5 yrs (cap $50M/yr)", conf: "verified" },
        { who: "CoreWeave", what: "Construction financing for the $1.8B project", amount: "$555M", conf: "reported" },
        { who: "CoreWeave → PSE&G infrastructure", what: "New substation and electrical infrastructure, funded by CoreWeave", amount: "~$150M", conf: "reported" },
        { who: "CoreWeave → Borough of Kenilworth", what: "Community benefits agreement (approved by council, Dec 2026): $20M/10yrs education & community + ~$6.7M facilities/emergency services", amount: "$26.7M committed", conf: "reported" },
        { who: "Land chain", what: "Onyx Equities/MIG bought 102–108 ac (2023, $187.5M); CoreWeave affiliate bought NEST 11 + 27 ac (Aug 2025)", amount: "$322M (2025 purchase, per dossier)", conf: "reported" }
      ],
      legal: [
        { what: "No lawsuit found against the project as of this cut. Legal record is regulatory: redeveloper designation and redevelopment agreement adopted Dec 2026; borough-commissioned independent technical review pending, redevelopment agreement reported unexecuted pending that review.", conf: "reported" },
        { what: "Capacity basis is disputed in public sources: CoreWeave states a 40 MW planned load for NEST 11; press figures of 250 MW describe the wider campus and are unconfirmed by CoreWeave. Borough ordinance states project cost ~$889.9M (building rehabilitation scope) vs company $1.8B (full investment scope).", conf: "reported" }
      ],
      sources: [
        ["CoreWeave — Kenilworth project page", "https://www.coreweave.com/ai-data-center-development/kenilworth-new-jersey"],
        ["BINJE — $26.7M community benefits agreement", "https://binje.com/sectors/tech-ai/inside-coreweaves-26-7m-community-benefits-agreement-with-kenilworth/"],
        ["Commercial Property Executive — $555M financing", "https://www.commercialsearch.com/news/exclusive-coreweave-lands-555m-for-1-8b-new-jersey-project"]
      ]
    },
    "DataOne Vineland (Nebius)": {
      builder: "DataOne Vineland LLC — 'AI factory designer, builder, owner and operator'. Construction led by Northeast Precast (Vineland-based, per Nebius). Nebius is tenant/operator of the GPU halls for Microsoft workloads.",
      workforce: "~1,000 construction jobs and ~200 permanent on-site jobs (Nebius/DataOne; ~90% of employees local). Rowan University paid co-op pipeline agreed Sep 2026 (first students from spring 2027).",
      contracts: [
        { who: "Nebius/Microsoft → DataOne", what: "Build-to-suit AI factory; Nebius deploys/manages servers on DataOne's campus. Contract value not disclosed in public sources.", amount: "Undisclosed", conf: "reported" },
        { who: "DataOne → NJDEP settlement", what: "Administrative consent order (Dec 2026): settled fine + environmental mitigation fund after unpermitted-generator enforcement", amount: "$486K fine + $1.45M mitigation (~$1.94M total)", conf: "verified" }
      ],
      legal: [
        { what: "NJDEP enforcement (Sep 2026): $1.07M penalty for operating 58–62 natural-gas generators without air permits; consent order requires 16 generators shut by 1 Jan and all removed by 16 Apr, with continuing fines for non-compliance.", conf: "verified" },
        { what: "Brown et al. v. DataOne — Cumberland County Superior Court class action (filed Jun 2026, noise/property values); motion to dismiss denied Nov 2026, case proceeds.", conf: "reported" },
        { what: "Hernandez v. DataOne USA, DataOne Vineland, Nebius Group, Nebius Inc. and Microsoft — federal class action 1:26-cv-15404 (D.N.J., filed 2 Dec 2026), nuisance/negligence over generator noise and vibration. An earlier federal suit (Montgomery) was voluntarily dropped; a separate Cumberland County suit against DataOne alone is also pending.", conf: "verified" },
        { what: "Earthjustice/Sustain SJ 60-day Clean Air Act notice (21 Oct 2026) over unpermitted engines. Vineland also issued a stop-work order on Bloom fuel-cell units during Phase 2 permitting (Aug 2026).", conf: "reported" }
      ],
      sources: [
        ["Nebius — Vineland project page (builder, jobs)", "https://nebius.com/vinelandnj"],
        ["Real Estate NJ — $2M DEP consent order", "https://re-nj.com/vineland-data-center-developer-to-pay-2-million-in-dep-settlement-tied-to-generator-violations/"],
        ["WHYY — third lawsuit names Microsoft/Nebius", "https://whyy.org/articles/vineland-new-jersey-data-center-lawsuit/"],
        ["Complaint, Hernandez v. DataOne (CourtListener)", "https://storage.courtlistener.com/recap/gov.uscourts.njd.614169/gov.uscourts.njd.614169.1.0.pdf"]
      ]
    },
    "QTS Piscataway": {
      builder: "QTS Data Centers (developer/operator). Acquired the 360,000 sq ft campus from DuPont Fabros in 2016. No GC named in public sources found; expansion topped out Aug 2022 with QTS's construction partners (unnamed).",
      workforce: "Expansion reporting cites 21,000+ site hours worked (2022). No published construction headcount or permanent-jobs figure found.",
      contracts: [
        { who: "QTS ← DuPont Fabros", what: "Acquisition of the Piscataway campus (101 Possumtown Road)", amount: "$125M (2016)", conf: "reported" },
        { who: "Expansion", what: "Two-story 90,000 sq ft addition (+15 MW) — contract value not disclosed", amount: "Undisclosed", conf: "reported" }
      ],
      legal: [
        { what: "No lawsuit found. Permitting record: preliminary/final site plan approval and variance relief sought from Piscataway for the two-story addition (light-industrial zone).", conf: "reported" }
      ],
      sources: [
        ["QTS — Piscataway expansion update", "https://qtsdatacenters.com/resources/new-builds-ashburn-shellhorn-and-piscataway-nj-expansion"],
        ["Data Center Dynamics — expansion filing, $125M acquisition", "https://www.datacenterdynamics.com/en/news/qts-files-for-permission-to-expand-piscataway-data-center-in-new-jersey"]
      ]
    },
    "Iron Mountain NJE-1": {
      builder: "Iron Mountain Data Centers (owner/operator, 3003 Woodbridge Ave, Edison). Named contractors on the public record: Etzel Engineering & Build (infrastructure upgrades — 4th Systecon chiller plant, 4×2.5 MW generators, switchgear replacement); Holder Construction Group as GC with Redpoint Contracting (underground utilities, 2019 phase); TBL Mission Critical (modular data center delivery, $25M, completed Apr 2024).",
      workforce: "No published construction headcount. Operations hiring is public: Critical Facility Technician roles at $64,800–$81,000 (lead roles $78,400–$98,000), 24×7 shift teams.",
      contracts: [
        { who: "Etzel Engineering & Build", what: "Infrastructure upgrades at the operating facility (chiller plant, generators, service-entrance switchgear)", amount: "$28M budget, 28-month duration", conf: "reported" },
        { who: "TBL Mission Critical", what: "Modular data center delivery/install for Iron Mountain, Edison", amount: "$25M (completed Apr 2024)", conf: "reported" },
        { who: "Redpoint Contracting (GC: Holder Construction)", what: "Underground utilities package (sewer/storm/fire/domestic) for a 175,651 SF phase", amount: "$1,353,238 (2019)", conf: "reported" }
      ],
      legal: [
        { what: "No lawsuit or enforcement action found in public sources searched. A 4 MW expansion was under construction during 2026 (company supplemental reporting).", conf: "reported" }
      ],
      sources: [
        ["Etzel Engineering & Build — Iron Mountain Edison ($28M)", "https://www.etzelengbld.com/projects/iron-mountain-edison"],
        ["Redpoint Contracting — $1.35M utilities, GC Holder (2019)", "https://redpointcontracting.com/2024/09/03/iron-mountain-data-center/"],
        ["Iron Mountain — NJE-1 facility page", "https://www.ironmountain.com/data-centers/locations/na/new-jersey"]
      ]
    },
    "Equinix Secaucus campus": {
      builder: "Equinix (owner/operator; NY2/NY4/NY5/NY6/NY9/NY11/NY12 in Secaucus, Carteret and North Bergen). Individual building GCs and contract values are not disclosed in public sources found.",
      workforce: "No published construction headcount for NJ builds. Secaucus/Carteret operations teams are actively hired (Critical Facilities IV/V, customer operations) — roles public, headcount undisclosed.",
      contracts: [
        { who: "—", what: "No NJ contract awards or values disclosed in sources searched. Portfolio investment figures published by third-party trackers are modelled estimates and are not used here.", amount: "Undisclosed", conf: "reported" }
      ],
      legal: [
        { what: "No NJ-specific lawsuit or enforcement action found in sources searched. NY12 (Secaucus) was tracked as under construction in 2026 registers.", conf: "reported" }
      ],
      sources: [
        ["Equinix NY5 IBX spec (800 Secaucus Road)", "https://www.equinix.com/content/dam/eqxcorp/en_us/documents/resources/ibx-tech-specs/ibx_ny5_en_feb2021.pdf"]
      ]
    },
    "Digital Realty New Jersey portfolio": {
      builder: "Digital Realty (owner/operator). Named builder on the public record: DPR Construction — 10 projects at the Piscataway facility since 2009 (62,000 sq ft of delivered data-center/PBB/fit-out work, 9.75 MW critical across four suites), which DPR credits as its entry to the NJ market.",
      workforce: "No published NJ construction headcount found. Operations hiring public (Clifton/Piscataway roles).",
      contracts: [
        { who: "DPR Construction ← Digital Realty", what: "10 Piscataway projects since 2009 (suites, fit-outs, powered base buildings). Values not published by DPR.", amount: "Undisclosed", conf: "verified" }
      ],
      legal: [
        { what: "No NJ-specific lawsuit found in sources searched.", conf: "reported" }
      ],
      sources: [
        ["DPR Construction — Digital Realty Piscataway (10 projects)", "https://www.dpr.com/projects/digital-realty-365-south-randolphville-road-data-center"]
      ]
    },
    "Centersquare EWR3-A": {
      builder: "Centersquare (Brookfield-backed owner/operator; formerly Cyxtera campuses). EWR2 Weehawken (300 JFK Blvd E / 1919 Park Ave) and EWR3 Piscataway (3 Corporate Place). Building contractors and contract values not disclosed in public sources found.",
      workforce: "Not disclosed for NJ sites in sources searched. 24/7 remote-hands operations staffing is standard for the portfolio; no headcount published.",
      contracts: [
        { who: "—", what: "Acquisition/construction contract values for the NJ campuses not disclosed in sources searched.", amount: "Undisclosed", conf: "reported" }
      ],
      legal: [
        { what: "No lawsuit found. Capacity figures conflict between operator materials (EWR3: 54.8 MW utility power on the spec sheet vs 18 MW in a campus brochure) — both are shown in the register rather than reconciled by guesswork.", conf: "reported" }
      ],
      sources: [
        ["Centersquare EWR spec sheet (45.7 MW / 54.8 MW)", "https://csquare.com/hubfs/CenterSquare/docs/Centersquare-EWR-SpecSheet.pdf"]
      ]
    },
    "CyrusOne NYM1": {
      builder: "CyrusOne (owner/operator). NYM1 Somerset (800 Cottontail Lane) and NYM2 Totowa. The dossier previously listed NYM1's location as undisclosed; CyrusOne's own site pages now publish both addresses — the register coordinates have been corrected accordingly (Somerset/Totowa, see site map).",
      workforce: "Not disclosed in sources searched for either NJ site.",
      contracts: [
        { who: "—", what: "Construction contract values not disclosed. CyrusOne publishes capacities instead: NYM1 23 MW total IT (430,000 sq ft), NYM2 6 MW critical IT (200,000 sq ft) — third-party registers list NYM2 at 16 MW, which CyrusOne's own figure does not support.", amount: "Undisclosed", conf: "verified" }
      ],
      legal: [
        { what: "No lawsuit or enforcement action found in sources searched.", conf: "reported" }
      ],
      sources: [
        ["CyrusOne — NYM1 Somerset (23 MW, 430,000 sq ft)", "https://www.cyrusone.com/data-centers/north-america/somerset-nj"],
        ["CyrusOne — NYM2 Totowa (6 MW)", "https://www.cyrusone.com/data-centers/north-america/totowa-nj-nym2"]
      ]
    },
    "T-Mobile Parsippany": {
      builder: "Correction to the dossier: the Parsippany site (4 Sylvan Way) is T-Mobile's regional switching/office facility per the EPA facility registry — not a commercial colocation data center. T-Mobile is owner/operator; no outside builder named.",
      workforce: "Not disclosed as a data-center workforce. The campus is a regional office/switching operation; a third-party tracker's '40 MW East Coast Hub' listing was withdrawn in Nov 2026 for lack of a public source.",
      contracts: [
        { who: "—", what: "No construction contracts found. The 105,135 sq ft HQ building was marketed for sale at ~$16M expectation (long-term net lease to T-Mobile) — a property transaction, not a data-center build.", amount: "Undisclosed", conf: "reported" }
      ],
      legal: [
        { what: "No lawsuit found. The '40 MW' figure in older trackers is unconfirmed by any primary source and should not be quoted as established capacity.", conf: "reported" }
      ],
      sources: [
        ["EPA facility registry via Data Center Record — 4 Sylvan Way switching facility", "https://datacenterrecord.org/projects/t-mobile-usa-inc-parsippany-data-center-nj"],
        ["Inside Towers — T-Mobile selling Parsippany regional HQ (~$16M)", "https://insidetowers.com/cell-tower-news-t-mobile-selling-regional-hq-in-new-jersey"]
      ]
    },
    "CoreWeave Edison": {
      builder: "Reported as a CoreWeave ~100 MW build in Edison (Middlesex County). No address, GC, permits or company announcement found in public sources searched — treat as reported/unconfirmed until a primary source appears.",
      workforce: "Undisclosed — no construction or permanent jobs figure found in any source searched.",
      contracts: [
        { who: "—", what: "No contracts, financing or land transaction found in public sources searched.", amount: "Undisclosed", conf: "reported" }
      ],
      legal: [
        { what: "No legal or permitting record found in sources searched.", conf: "reported" }
      ],
      sources: [
        ["USDataMap — CoreWeave Edison NJ (100 MW, under construction)", "https://usdatamap.com/facility/coreweave-edison-nj-nj-cw-2"],
        ["ElectricChoice NJ register — CoreWeave Edison 100 MW listed", "https://www.electricchoice.com/datacenters/new-jersey/"]
      ]
    }
  },
  statewideLegal: [
    { what: "Hexa Builders v. Monroe Township (Gloucester Co.) — developer suit filed Jun 2026 after the township removed data centers from the redevelopment zone and banned them townwide; transferred to federal court (Camden). Damages sought exceed $300M per the complaint as reported.", conf: "reported" },
    { what: "E. Kahn Development v. Montgomery Township (Somerset Co., SOM-L-001072-26, filed 31 Jul 2026) — challenge to the township's data-center ban; the widely repeated '$300M' figure was corrected on the record as not being in the complaint.", conf: "reported" },
    { what: "National Land Developers v. Andover Township (Sussex Co., filed 10 Jul 2026) — challenged Ordinance 2026-13 banning data centers; dismissed with prejudice at the developer's election (reported 2026).", conf: "reported" },
    { what: "State layer: Data Center Fair Share Act (P.L.2026 c.32, signed 7 Jul 2026) — >50 MW facilities face the 85% power-cost guarantee, separate rate class and priority curtailment; BPU large-load proceedings follow from it.", conf: "verified" }
  ]
};

/* §9 — Maintenance & after-build service contracts (added Dec 2026 sprint).
   Finding across all ten: operations are run in-house by 24/7 operator teams;
   specialist vendors are engaged per task. No operator publishes NJ service-contract
   values. "Undisclosed" below was searched, not assumed. */
window.NJ_MAINTENANCE = {
  "CoreWeave NEST 11": {
    model: "In-house CoreWeave Global Data Center Operations. Kenilworth postings: Facilities Command Center Engineers (24/7, MOPs/EOPs, telemetry, vendor dispatch) and Data Center Technicians for hardware maintenance. No external facilities-management contractor named; contract values undisclosed. Ops hiring precedes the Jan 2027 operation date.",
    lines: [
      { what: "Facilities Command Center (in-house, Kenilworth) — monitors telemetry, dispatches on-site teams/vendors during maintenance and events.", conf: "reported" },
      { what: "143 permanent positions at >=$79,000 (company commitment tied to the $250M NJEDA credit) include the operations/maintenance workforce; split by function undisclosed.", conf: "verified" }
    ]
  },
  "DataOne Vineland (Nebius)": {
    model: "In-house DataOne operations in Vineland (Operations Director posting: 'own the day-to-day running of our AI Factories, 24/7'). Facility operations engineers 'coordinate mechanical contractors, vendors, and equipment manufacturers during maintenance, repairs, inspections, testing and commissioning' — vendors exist but are unnamed publicly. Nebius runs its own GPU/IT operations inside the tenant halls. ~200 permanent jobs (Nebius).",
    lines: [
      { what: "Generator/plant maintenance becomes a defined scope under the Dec 2026 NJDEP consent order (consent order: 16 generators shut by 1 Jan, all removed by 16 Apr; fuel-cell transition follows). Service provider names/values undisclosed.", conf: "reported" },
      { what: "In-house mechanical/electrical facility engineers and a Senior BMS Director role (Vineland postings) own building-systems maintenance and optimisation.", conf: "reported" }
    ]
  },
  "QTS Piscataway": {
    model: "In-house QTS operations ('Powered by People'; ITIL-certified operations personnel, 24/7 on-site security). No facilities-management contractor or service-contract value is named in any public source found for this campus.",
    lines: [
      { what: "Maintenance model is operator-staffed; specialist vendor names/values undisclosed.", conf: "reported" }
    ]
  },
  "Iron Mountain NJE-1": {
    model: "In-house IMDC operations: 24/7 Critical Facilities Technicians (Edison postings, $64,800–$81,000; lead technicians $78,400–$98,000) plus 24/7 Smart Hands for customer hardware work. Etzel's $28M scope (see contracts) was capital upgrade work, not ongoing maintenance. At corporate level Iron Mountain directs facilities-maintenance suppliers through a CBRE-managed North American programme (company procurement page) — a site-level NJE-1 service contract is not published.",
    lines: [
      { what: "OEM/vendor maintenance (chillers, generators, switchgear) coordinated by IMDC engineering; provider names per system undisclosed for this site.", conf: "reported" }
    ]
  },
  "Equinix Secaucus campus": {
    model: "In-house Critical Facilities teams in Secaucus/Carteret run and maintain HVAC, power, plumbing, fire/life-safety and grounds. Equinix's own Lead/Engineer job descriptions state the model explicitly: the role 'facilitates selection of vendors for outsourced maintenance activities', directs vendors and approves their work — i.e. in-house crew + per-task outsourced vendors. No NJ vendor names or contract values published.",
    lines: [
      { what: "Vendor selection for outsourced maintenance is a defined duty of Secaucus Critical Facilities Lead/Engineer roles (company postings).", conf: "verified" }
    ]
  },
  "Digital Realty New Jersey portfolio": {
    model: "In-house facility engineering and operations (Clifton-based Manager, Facility Engineering role held since 2010; Senior Critical Facility Engineers in Clifton). DPR Construction's role was project delivery (10 Piscataway projects), not ongoing maintenance. No NJ facilities-management contract named or priced in public sources found.",
    lines: [
      { what: "Operations staffing is operator-employed; per-system service vendors undisclosed.", conf: "reported" }
    ]
  },
  "Centersquare EWR3-A": {
    model: "In-house Centersquare facilities technicians (shift roles advertised for NJ sites) under Data Center Site Managers whose remit explicitly includes 'vendor management of various vendors and suppliers, oversight of maintenance, repair, installation and operation of the facility'. Vendor names and contract values undisclosed in sources searched.",
    lines: [
      { what: "Remote-hands/Smart-hands customer work is delivered by site staff around the clock (operator spec sheets).", conf: "reported" }
    ]
  },
  "CyrusOne NYM1": {
    model: "In-house CyrusOne 24/7/365 Operations & Maintenance organisation — Critical Environments Operator levels 1–4 at Somerset/Totowa, and a Chief Engineer at 800 Cottontail Lane responsible for all electrical/mechanical maintenance and daily operations. No external FM contractor or contract value published for the NJ sites.",
    lines: [
      { what: "Somerset Chief Engineer owns E/M maintenance (named-role evidence, company site). Specialist vendor names undisclosed.", conf: "reported" }
    ]
  },
  "T-Mobile Parsippany": {
    model: "Not applicable as a data-center maintenance record: 4 Sylvan Way is a regional switching/office facility (EPA registry). Building services fall under normal corporate real-estate management; no data-center service contracts exist in the public record for this site, and the building was marketed for sale (~$16M).",
    lines: [
      { what: "Recorded as not-a-data-center for §9 purposes; do not carry a maintenance-contract row for it in market totals.", conf: "verified" }
    ]
  },
  "CoreWeave Edison": {
    model: "No maintenance record can exist yet in public sources: the site itself is reported/unconfirmed (no address, announcement or permit found). Operations model undisclosed.",
    lines: [
      { what: "Revisit only if/when a primary source (CoreWeave, borough, NJEDA) confirms the Edison build.", conf: "reported" }
    ]
  }
};

/* §§1/4/7/8/11 — Originator, design team, commissioning, tenants, ownership transfers.
   Researched Dec 2026 sprint. Undisclosed = searched public record, not found. */
window.NJ_ORIGIN = {
  "CoreWeave NEST 11": {
    origin: "Onyx Equities + Machine Investment Group JV bought the former Merck campus (2000 Galloping Hill Rd) for $187.5M (2023; one source says 2022 close) and rebranded it NEST (Northeast Science & Technology Center), recruiting data-center tenants. CoreWeave leased Building 11 long-term in Oct 2024 (280,000 sq ft, $1.2B plan), then bought the building + 27 acres in Aug 2025 for $322M. Idea chain: Merck exit → Onyx/MIG campus repositioning → CoreWeave anchor conversion.",
    design: "Design firm/GC not named in public sources found. Borough record names an independent technical review (Ostergaard report in the borough packet) and engineer Dan Miola as a project witness; rooftop air handlers + on-grade chiller plant + generator yard per that review.",
    commissioning: "Undisclosed — no commissioning agent named publicly. Construction end Dec 2026 / operations from Jan 2027 per company/borough materials.",
    tenants: "CoreWeave self-operated GPU cloud (no external tenant). NJEDA award requires 143 jobs at >=120% of Union County median.",
    transfers: "Merck → Onyx/MIG JV $187.5M (2023) → CoreWeave lease (2024) → CoreWeave purchase $322M (Aug 2025). $555M construction financing reported at purchase (CPE)."
  },
  "DataOne Vineland (Nebius)": {
    origin: "John Ruga (CEO, Northeast Precast) originated the site: land first planned as the Silica Sands golf course / ballfields on former sand-mining & golf-course land; NEP and affiliate LJR Real Estate LLC owned Lot 1.01, secured the developer and conveyed to DataOne Vineland LLC (deed 23 Jul 2025). DataOne + Northeast Precast partnership announced 2025 (undisclosed NEP investment).",
    design: "Named on the public record: Northeast Precast (construction lead/GC role; city inspections May 2025–Apr 2026 list NEP as site agent), E-Finity Distributed Generation LLC (distributed generation/fuel cells), Bala Consulting Engineers, Building Theory (DataOne award credit). Full design team/values undisclosed.",
    commissioning: "Undisclosed by name. Practical commissioning reality is documented adversely: 16 generators online Oct 2025 without air permits, 62 by Jun 2026 — energisation ran ahead of permitting (NJDEP $1.07M penalty, Dec 2026 consent order).",
    tenants: "Anchor contract: Microsoft–Nebius $17.4B over 5 years (to 2031, expandable to $19.4B), announced Sep 2025 — Microsoft buys dedicated GPU capacity, first delivered from Vineland. Nebius is tenant/operator of the GPU halls; DataOne owns/develops the campus at 3963 S Lincoln Ave (~106 acres).",
    transfers: "NEP/LJR Real Estate → DataOne Vineland LLC (Jul 2025, price unstated). No later sale found."
  },
  "QTS Piscataway": {
    origin: "DuPont Fabros Technology developed the campus (built 2012, 'NJ1'; only the first half of the 360,000 sq ft building built out). QTS bought it in Jun 2016 for $125M (cash + revolver) amid a NJ space surplus, then expanded (+90,000 sq ft/15 MW, topped out Aug 2022).",
    design: "Original design by DuPont Fabros (in-house development model typical for DFT); expansion design team/GC not named publicly. QTS standard 'Freedom' design referenced for its newer campuses, not confirmed for Piscataway works.",
    commissioning: "Undisclosed by name for original build and expansion in sources searched.",
    tenants: "Multi-tenant wholesale/colo (QTS Piscataway 1, 101 Possumtown Rd; 65 MW+ critical power, LEED Gold, ENERGY STAR). Tenant names not disclosed.",
    transfers: "DuPont Fabros → QTS $125M (Jun 2016). QTS itself taken private by Blackstone (2021) at portfolio level — above this asset's record."
  },
  "Iron Mountain NJE-1": {
    origin: "IO Data Centers converted the former New York Times printing plant (830,000 sq ft, 43 acres, 3003 Woodbridge Ave) — IO's NJ campus opened c.2011 with ~100 MW utility capacity. Iron Mountain bought IO's US operations (4 sites incl. Edison) in Dec 2017 for ~$1.32B, closed Jan 2018, because it wanted the data-center real estate + contracts.",
    design: "Original conversion by IO Data Centers. Later capital works: Etzel Engineering & Build ($28M upgrades), Holder Construction GC / Redpoint utilities (2019), TBL Mission Critical modular delivery ($25M, 2024). Architects/engineers of record for the original conversion not named in sources searched.",
    commissioning: "Undisclosed by named agent. Facility is TIA-942 certified, concurrently maintainable, N+1 cooling with liquid cooling available (operator page).",
    tenants: "Multi-tenant colo + modular suites (named suites in public listings include LexisNexis). 30 MW capacity, 100% renewable matched, 18,000+ rooftop solar panels.",
    transfers: "NYT printing plant → IO Data Centers (conversion) → Iron Mountain (Jan 2018, part of $1.32B IO US deal). 4 MW expansion under construction through 2026."
  },
  "Equinix Secaucus campus": {
    origin: "Secaucus cluster grew from Switch and Data's North Bergen/Secaucus carrier hotels on Hartz Mountain land. Equinix acquired Switch and Data on 4 May 2010 for $683.4M; NY5 (800 Secaucus Rd, 275,322 sq ft tilt-up) was leased Apr 2010, opened phase 1 in 2012 and expanded in phases through 2019 (incl. an $80M NJ expansion opening).",
    design: "Building-level architects/GCs for NY-series phases not named in sources searched. Equinix runs a global design & construction (GDC) organisation in-house (company careers/org pages).",
    commissioning: "Undisclosed by named agent per site in sources searched.",
    tenants: "Financial-services and cloud on-ramps (AWS Direct Connect etc.); Carrier-neutral IBX. Tenant-level contracts undisclosed.",
    transfers: "Switch and Data → Equinix $683.4M (2010). Hartz Mountain remains the Secaucus landowner/developer counterparty in leases (275 Hartz Way expansion discussions with the town are in the public record)."
  },
  "Digital Realty New Jersey portfolio": {
    origin: "Digital Realty acquired 365 South Randolphville Road, Piscataway on 14 Feb 2008 for ~$20.2M as a 265,000 sq ft redevelopment project, then built phases from 2009 (DPR's first NJ project). The 2015 Telx acquisition ($1.89B) later folded NJ interconnection assets (Clifton etc.) into the same operating portfolio.",
    design: "Named: Highland Associates — architectural & engineering services for master planning of the Piscataway campus plus PBB and tenant-suite design (incl. 1,200 kW suite work 2017–2020). DPR Construction delivered 10 projects there (62,000 sq ft, 9.75 MW critical).",
    commissioning: "Undisclosed by named agent in sources searched; Highland/DPR scopes include commissioning oversight/close-out at portfolio level (firm pages).",
    tenants: "Wholesale/colo suites + interconnection (EWR-series). Tenant names largely undisclosed.",
    transfers: "2008 acquisition $20.2M (Piscataway) → phased development; Telx portfolio acquired 2015 ($1.89B) → today's 9-site NJ portfolio."
  },
  "Centersquare EWR3-A": {
    origin: "The NJ campuses (EWR2 Weehawken, EWR3 Piscataway, EWR5 Secaucus) were Cyxtera assets. Brookfield bought substantially all Cyxtera data-center assets out of its Jun 2023 bankruptcy for $775M (Nov 2023), bought underlying real estate at 7 sites, merged Cyxtera + Evoque under the Centersquare brand (Apr 2024), and later paid ~$1B cash for 10 properties (portfolio to 80 facilities).",
    design: "Original Cyxtera-era design teams not named in sources searched for EWR3. Operator spec sheets publish power/cooling/security standards (see legal note on conflicting MW figures).",
    commissioning: "Undisclosed by named agent.",
    tenants: "Multi-tenant fiber-linked colo (12 service providers on EWR3 spec sheet; SOC/PCI/ISO certifications). Tenant names undisclosed.",
    transfers: "Cyxtera → Brookfield (bankruptcy sale, $775M assets, 2023) → rebranded Centersquare (2024); Brookfield simultaneously became the real-estate owner at key sites."
  },
  "CyrusOne NYM1": {
    origin: "Sentinel Data Centers developed NJ-1 in Somerset (800 Cottontail Lane, 430,000 sq ft) as a multi-tenant enterprise facility. CyrusOne bought NJ-1 + NC-1 (Durham) from Sentinel for $490M combined — agreement Feb 2017, closed 28 Feb 2017 (SEC filing) — financing from forward equity + credit facility. CyrusOne itself was later taken private by KKR/GIP (2021) at portfolio level.",
    design: "Sentinel-era architect/GC not named in sources searched. Facility specs published by CyrusOne: Tier III+, N+2, LEED Gold Core & Shell, 42-inch raised floor, 26-ft ceilings.",
    commissioning: "Undisclosed by named agent. CyrusOne site page states design/construction/commissioning to enterprise standards (no agent named).",
    tenants: "Regulated-industry tenants (financial, healthcare, tech per CyrusOne). Names undisclosed.",
    transfers: "Sentinel → CyrusOne $490M for NJ-1+NC-1 (2017) → CyrusOne portfolio to KKR/GIP (2021). NYM2 Totowa (6 MW critical IT per CyrusOne) is the second NJ site."
  },
  "T-Mobile Parsippany": {
    origin: "4 Sylvan Way is a T-Mobile regional switching/office campus (EPA registry FRS 110015123267) — a corporate facility, not a merchant data center. Its inclusion in data-center trackers at '40 MW' is unconfirmed, and one tracker withdrew the listing in Nov 2026 for lack of a public source.",
    design: "Not applicable — no data-center design record exists publicly for this site.",
    commissioning: "Not applicable.",
    tenants: "T-Mobile internal wireless switching/office use only (per EPA registry description).",
    transfers: "105,135 sq ft HQ building marketed for sale at ~$16M expectation under a long-term net lease to T-Mobile with ~7 years remaining (broker/press reporting). No data-center transaction."
  },
  "CoreWeave Edison": {
    origin: "Undisclosed — no originator, announcement or primary source found. The ~100 MW 'under construction' record exists only in third-party registers (USDataMap/ElectricChoice). Until a CoreWeave, borough or NJEDA source appears, this row stays flagged reported/unconfirmed in every field.",
    design: "Undisclosed — no design team named anywhere found.",
    commissioning: "Undisclosed — no build record found.",
    tenants: "Undisclosed — no tenant/anchor contract found.",
    transfers: "None found — no land transaction located in public sources searched."
  }
};

/* §6 trade packages (Task 1) + §13 actor registry (Task 4) + promised-vs-delivered (Task 5). */
window.NJ_TRADES = {
  "CoreWeave NEST 11": [
    { trade: "Electrical infrastructure (new substation + distribution)", firm: "CoreWeave-funded PSE&G infrastructure programme", amount: "~$150M", conf: "reported" },
    { trade: "General contractor", firm: "Not named in any public source found", amount: "Undisclosed", conf: "reported" },
    { trade: "Cooling plant (29 chillers, elevated yard) + 31 generators (equipment)", firm: "Equipment vendors not named publicly", amount: "Undisclosed", conf: "reported" }
  ],
  "DataOne Vineland (Nebius)": [
    { trade: "Turnkey building delivery (JV partner + construction lead)", firm: "Northeast Precast (invested an undisclosed sum in DataOne; partnership Mar 2025). DataOne is itself a JV of DataOne's European parent + Northeast Precast; John Ruga (NEP CEO) is a principal.", amount: "Undisclosed sum", conf: "reported" },
    { trade: "Distributed generation / interim power", firm: "E-Finity Distributed Generation LLC (named project partner)", amount: "Undisclosed", conf: "reported" },
    { trade: "Permanent power (fuel cells)", firm: "Bloom Energy — supply deal with Nebius (May 2026); Phase 2 (587,980 sq ft + LNG tank) approved Aug 2026 per planning record; would be Bloom's largest single-site deployment", amount: "Undisclosed", conf: "reported" },
    { trade: "Engineering", firm: "Bala Consulting Engineers; Building Theory (named project partners)", amount: "Undisclosed", conf: "reported" }
  ],
  "QTS Piscataway": [
    { trade: "Original build (2012)", firm: "DuPont Fabros Technology (developer-builder)", amount: "Part of $125M 2016 sale", conf: "reported" },
    { trade: "Expansion (+90,000 sq ft / 15 MW, topped out Aug 2022)", firm: "QTS construction partners — unnamed; >21,000 site hours reported", amount: "Undisclosed", conf: "reported" }
  ],
  "Iron Mountain NJE-1": [
    { trade: "Infrastructure upgrades (4th chiller plant, 4x2.5 MW generators, switchgear replacement)", firm: "Etzel Engineering & Build", amount: "$28M budget / 28 months", conf: "reported" },
    { trade: "Modular data center delivery & install", firm: "TBL Mission Critical", amount: "$25M (completed Apr 2024)", conf: "reported" },
    { trade: "Underground utilities (2019 phase, 175,651 SF)", firm: "Redpoint Contracting under GC Holder Construction Group", amount: "$1,353,238", conf: "reported" },
    { trade: "Rooftop solar (7.2 MW array, 18,000+ panels)", firm: "Iron Mountain programme (largest at any NA data center per operator)", amount: "Undisclosed", conf: "reported" }
  ],
  "Equinix Secaucus campus": [
    { trade: "Design & construction", firm: "Equinix Global Design & Construction (in-house); building-level GCs/trades not named publicly for NY-series phases", amount: "Undisclosed", conf: "reported" },
    { trade: "Landlord/developer counterparty (Secaucus)", firm: "Hartz Mountain Industries (275 Hartz Way expansion in town record)", amount: "Undisclosed", conf: "reported" }
  ],
  "Digital Realty New Jersey portfolio": [
    { trade: "Piscataway delivery (10 projects since 2009: 4 suites, 2 fit-outs, PBB/office)", firm: "DPR Construction", amount: "Undisclosed (62,000 sq ft delivered; 9.75 MW critical)", conf: "verified" },
    { trade: "Architecture & engineering (master planning, PBB + suite design)", firm: "Highland Associates", amount: "Undisclosed", conf: "verified" },
    { trade: "Suite build-outs (example: 25,000 sq ft suites/CRAC/UPS rooms, Clifton)", firm: "Americon/HITT (general contractor on cited package)", amount: "Undisclosed", conf: "reported" }
  ],
  "Centersquare EWR3-A": [
    { trade: "Build/upgrade contractors", firm: "Not named in public sources found for EWR2/EWR3/EWR5 (Cyxtera-era scopes undisclosed)", amount: "Undisclosed", conf: "reported" }
  ],
  "CyrusOne NYM1": [
    { trade: "Original development", firm: "Sentinel Data Centers (NJ-1); architect/GC not named in sources searched", amount: "Part of $490M NJ-1+NC-1 sale (2017)", conf: "verified" }
  ],
  "T-Mobile Parsippany": [
    { trade: "Not a data-center build — no trade packages exist in the public record for this site", firm: "—", amount: "—", conf: "verified" }
  ],
  "CoreWeave Edison": [
    { trade: "No trade record exists in public sources — site unconfirmed", firm: "—", amount: "Undisclosed", conf: "reported" }
  ]
};

window.NJ_VERIFY = {
  "CoreWeave NEST 11": "Promised vs delivered: NOT YET TESTABLE — operations begin Jan 2027. Promise conflict unresolved: company 1,500+ construction / 143 permanent jobs vs borough ordinance 600 / 20–25. Re-verify against NJEDA compliance reports after opening.",
  "DataOne Vineland (Nebius)": "Partially delivered: operating since late 2025 (first power block) with ~200 permanent jobs promised; in-house ops hiring (Operations Director, facility engineers, BMS Director) confirms ramp, headcount delivered not published. Compliance test pending: NJDEP consent-order generator-removal deadline.",
  "QTS Piscataway": "Delivered: campus operating; 2022–23 expansion (+15 MW) completed per QTS. Jobs promised: none published, so nothing to verify against.",
  "Iron Mountain NJE-1": "Delivered: operating campus; 4 MW expansion under construction through 2026 (company supplemental). Solar array operational per operator. Jobs: no promise on record to verify.",
  "Equinix Secaucus campus": "Delivered: NY-series operating and expanding (NY12 tracked under construction 2026). No NJ jobs promise on record to verify.",
  "Digital Realty New Jersey portfolio": "Delivered: operating portfolio; DPR's 10-project Piscataway record is delivered-work evidence. No jobs promise on record.",
  "Centersquare EWR3-A": "Delivered: operating campuses. No jobs/MW promise on record; capacity conflict (54.8 vs 18 MW) unresolved at operator level.",
  "CyrusOne NYM1": "Delivered: operating at published 23 MW (NYM1) / 6 MW (NYM2) per CyrusOne. No jobs promise on record.",
  "T-Mobile Parsippany": "Verification result: NOT A DATA CENTER — the 40 MW promise in trackers has no primary source and one tracker withdrew it (Nov 2026). Excluded from delivered-MW totals.",
  "CoreWeave Edison": "Unverifiable: no primary source confirms the build, so no promise exists to verify. Keep flagged unconfirmed."
};

window.NJ_ACTORS = [
  ["CoreWeave", "Owner/operator/developer", "NEST 11 (+ Edison reported)", "$1.8B project; $322M purchase; $250M credit; $555M financing", "verified"],
  ["Onyx Equities", "Land assembler / campus repositioner", "Kenilworth NEST campus", "$187.5M purchase (2023, with MIG)", "verified"],
  ["Machine Investment Group", "JV partner (land)", "Kenilworth NEST campus", "co-buyer $187.5M", "verified"],
  ["NJEDA", "Incentive awarding body", "NEST 11", "$250M Next NJ–AI credit (Nov 2025)", "verified"],
  ["DataOne (USA/Vineland LLC)", "Developer/builder/owner; JV with Northeast Precast", "Vineland", "Nebius build-to-suit (value undisclosed)", "verified"],
  ["Northeast Precast", "JV partner, construction lead, originator firm", "Vineland", "Undisclosed investment (Mar 2025)", "reported"],
  ["John Ruga", "Originator (person) — NEP CEO", "Vineland", "—", "reported"],
  ["Nebius Group", "Tenant/operator; Microsoft contractor", "Vineland", "$17.4B Microsoft deal (5 yr)", "verified"],
  ["Microsoft", "Anchor customer (via Nebius)", "Vineland", "$17.4B / 5 yrs, to $19.4B", "verified"],
  ["Bloom Energy", "Fuel-cell power supplier", "Vineland Phase 2", "Undisclosed (deal May 2026)", "reported"],
  ["E-Finity Distributed Generation", "Interim distributed generation", "Vineland", "Undisclosed", "reported"],
  ["Bala Consulting Engineers", "Engineering", "Vineland", "Undisclosed", "reported"],
  ["NJDEP", "Environmental regulator/enforcer", "Vineland (+ statewide)", "$1.07M penalty → ~$1.94M consent order", "verified"],
  ["QTS Data Centers", "Owner/operator", "Piscataway (+ East Windsor)", "$125M campus purchase (2016)", "verified"],
  ["DuPont Fabros Technology", "Original developer-seller", "Piscataway (built 2012)", "$125M sale to QTS", "verified"],
  ["Iron Mountain", "Owner/operator", "NJE-1 Edison", "IO US acquisition $1.32B (2018)", "verified"],
  ["IO Data Centers", "Original converter/operator", "Edison (ex-NYT printing plant)", "—", "verified"],
  ["Etzel Engineering & Build", "Infrastructure upgrade contractor", "NJE-1", "$28M budget", "reported"],
  ["Holder Construction", "GC (2019 phase)", "NJE-1", "GC of record (Redpoint pkg $1.35M)", "reported"],
  ["Redpoint Contracting", "Underground utilities sub", "NJE-1", "$1,353,238 (2019)", "reported"],
  ["TBL Mission Critical", "Modular DC delivery", "NJE-1", "$25M (2024)", "reported"],
  ["CBRE", "Corporate FM programme (Iron Mountain-wide)", "Iron Mountain NA facilities*", "Undisclosed (*site-level NJE-1 contract not published)", "reported"],
  ["Equinix", "Owner/operator", "Secaucus/North Bergen/Carteret NY-series", "Switch & Data deal $683.4M (2010)", "verified"],
  ["Switch and Data", "Original carrier-hotel operator", "North Bergen/Secaucus", "Acquired $683.4M (2010)", "verified"],
  ["Hartz Mountain Industries", "Secaucus landowner/developer", "275 Hartz Way / Secaucus campus", "Undisclosed", "reported"],
  ["Digital Realty", "Owner/operator", "Piscataway, Clifton, Carlstadt, Totowa", "$20.2M Piscataway buy (2008); Telx $1.89B (2015)", "verified"],
  ["DPR Construction", "Builder (10 projects)", "Piscataway", "Undisclosed (62,000 sq ft delivered)", "verified"],
  ["Highland Associates", "Architect/engineer", "Piscataway campus master planning", "Undisclosed", "verified"],
  ["Centersquare", "Owner/operator", "EWR2/EWR3/EWR5", "Cyxtera assets $775M (2023)", "verified"],
  ["Brookfield", "Sponsor/owner behind Centersquare", "NJ campuses + portfolio", "$775M + ~$1B property deals", "verified"],
  ["Cyxtera", "Predecessor operator (bankrupt 2023)", "EWR2/EWR3/EWR5", "Sold via bankruptcy", "verified"],
  ["CyrusOne", "Owner/operator", "NYM1 Somerset, NYM2 Totowa", "$490M Sentinel deal (2017, with NC-1)", "verified"],
  ["Sentinel Data Centers", "Original developer-seller", "Somerset NJ-1", "$490M combined sale (2017)", "verified"],
  ["KKR / GIP", "Sponsor buyers (portfolio level)", "CyrusOne (2021)", "Portfolio transaction", "reported"],
  ["Blackstone", "Sponsor owner (portfolio level)", "QTS (2021)", "Portfolio transaction", "reported"]
];
