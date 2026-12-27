/* ==================================================================
   NEW JERSEY DEEP DIVE
   A single-state dossier: what the counts mean, who controlled the
   land, who built, who supplied power, and what the state now requires.
   Confidence tags mirror the rest of the atlas:
     verified  = named party on the record / primary disclosure
     reported  = credible trade or news reporting, not confirmed by all parties
     modeled   = atlas inference from the phase pattern, not site-specific
   ================================================================== */
window.NJ = {
  meta: {
    cut: "November 2026",
    code: "NJ",
    name: "New Jersey",
    standfirst:
      "New Jersey is not a greenfield AI state. It is a retrofit and infill market: former pharma campuses, 1980s-2000s carrier hotels and Meadowlands industrial sites, rewired for GPUs inside the densest latency envelope in the world.",
    thesis: [
      "The estate is old, dense and small compared with Virginia or Texas. What is changing is density: a handful of 100-350 MW AI conversions now sit on top of a 500-1,300 MW commercial base.",
      "Land is rarely bought from farmers. It is bought from pharma, telecoms and industrial landlords, often with power infrastructure already attached.",
      "The binding constraint is not concrete. It is PJM interconnection, municipal consent and, since July 2026, the cost-guarantee regime of the Data Center Fair Share Act."
    ]
  },

  headline: [
    { label: "Facilities tracked", value: "128", unit: "", note: "ElectricChoice, 16 counties, Oct 2026" },
    { label: "Commercial sites", value: "35", unit: "", note: "usdatamap, ~972 MW nameplate" },
    { label: "Disclosed nameplate", value: "1.31", unit: "GW", note: "sum of county MW where published" },
    { label: "Derived IT load", value: "390", unit: "MW", note: "2.2 TWh/yr, atlas estimate" },
    { label: "In development", value: "8", unit: "", note: "under construction or planned" },
    { label: "Municipal bans", value: "110", unit: "", note: "Pinelands Alliance, Oct 2026" }
  ],

  counts: [
    {
      source: "ElectricChoice",
      count: "128",
      basis: "All tracked facilities, including enterprise server rooms and carrier hotels",
      date: "Oct 2026",
      tier: "verified"
    },
    {
      source: "usdatamap",
      count: "35",
      basis: "Commercial colocation and hyperscale sites, about 972 MW nameplate",
      date: "2026",
      tier: "reported"
    },
    {
      source: "Cleanview",
      count: "28 on 24 campuses",
      basis: "21 operating, 1 under construction, 6 planned; building-level projects",
      date: "3 Nov 2026",
      tier: "reported"
    },
    {
      source: "dcmap",
      count: "110",
      basis: "Facilities plus projects, about 1.2 GW; 635 MW planned or under construction",
      date: "2026",
      tier: "reported"
    },
    {
      source: "Business Insider (cited)",
      count: "~58",
      basis: "Built or approved for construction by end-2024",
      date: "2024",
      tier: "reported"
    },
    {
      source: "Kadoa",
      count: "55",
      basis: "Sites, wider definition than commercial colocation",
      date: "2026",
      tier: "reported"
    }
  ],

  counties: [
    { name: "Hudson", facilities: 32, mw: 126, note: "Secaucus, Jersey City, Newark edge; carrier hotels and Wall Street latency" },
    { name: "Middlesex", facilities: 26, mw: 330, note: "Piscataway, Edison; the densest AI conversion cluster" },
    { name: "Somerset", facilities: 16, mw: 70, note: "Bridgewater, Somerset; enterprise and financial colocation" },
    { name: "Essex", facilities: 9, mw: null, note: "Newark; urban colocation, limited new footprint" },
    { name: "Bergen", facilities: 8, mw: 18, note: "Meadowlands edge; small footprint, high land cost" },
    { name: "Passaic", facilities: 7, mw: 27, note: "Clifton, Totowa; industrial conversion" },
    { name: "Monmouth", facilities: 7, mw: null, note: "Wall Township; NJFX cable landing and back-office sites" },
    { name: "Morris", facilities: 5, mw: 40, note: "Parsippany; T-Mobile and enterprise" },
    { name: "Ocean", facilities: 3, mw: null, note: "Pinelands fringe; water and land-use sensitivity" },
    { name: "Union", facilities: 3, mw: 250, note: "Kenilworth NEST; the state's largest single AI conversion" },
    { name: "Cumberland", facilities: 3, mw: 450, note: "Vineland; DataOne/Nebius and the 350 MW campus" },
    { name: "Hunterdon", facilities: 2, mw: null, note: "Rural west; small enterprise sites" },
    { name: "Atlantic", facilities: 2, mw: null, note: "Atlantic City corridor; limited fibre density" },
    { name: "Mercer", facilities: 2, mw: null, note: "Trenton/Princeton; research and enterprise" },
    { name: "Gloucester", facilities: 2, mw: null, note: "South Jersey industrial; power-constrained" },
    { name: "Sussex", facilities: 1, mw: null, note: "Single rural site" }
  ],

  lifecycle: [
    {
      n: "01",
      name: "Origination & site selection",
      timing: "M0-M6",
      parties: "Operator or tenant; site-selection brokers; NJEDA and Choose New Jersey; utility account teams",
      nj: "The search is driven by latency to Manhattan and by available power, not by cheap land. Sites are scored on substation capacity, fibre routes and whether the building can take 40-250 MW of IT load.",
      confidence: "reported"
    },
    {
      n: "02",
      name: "Land control & diligence",
      timing: "M2-M9",
      parties: "Landowner; buyer or JV; broker; environmental consultant; title and survey; structural engineer",
      nj: "Two models dominate. Brownfield purchase with power already on site (Kenilworth) or a build-to-suit where the developer retains the land and the tenant takes the building (Vineland). Phase I/II environmental work matters on former pharma and industrial land.",
      confidence: "verified"
    },
    {
      n: "03",
      name: "Entitlement & community consent",
      timing: "M4-M14",
      parties: "Municipal planning board; zoning counsel; civil engineer; lobbyists; residents and advocacy groups",
      nj: "This is now the long pole. Planning-board approvals are site-specific, and more than 100 municipalities have adopted moratoria or bans. Kenilworth and Vineland both moved from low-attention approvals to organised opposition.",
      confidence: "verified"
    },
    {
      n: "04",
      name: "Power & interconnection",
      timing: "M4-M36",
      parties: "PJM; PSE&G, JCP&L or Atlantic City Electric; on-site generation vendors; energy consultant",
      nj: "PSE&G says a New Jersey data center takes two to four years to build, and its own forecast puts data-center demand at 3,084 MW by summer 2031. Interconnection and the new Fair Share guarantee run in parallel with construction, not before it.",
      confidence: "verified"
    },
    {
      n: "05",
      name: "Design & engineering",
      timing: "M6-M18",
      parties: "Architect of record; structural, civil and MEP engineers; commissioning agent; equipment vendors",
      nj: "Retrofit work is structural first: floor loading, vibration, ceiling height and riser space decide how much GPU density a 1980s lab or telecom building can actually take. Greenfield pads are simpler but scarce.",
      confidence: "modeled"
    },
    {
      n: "06",
      name: "Demolition, sitework & foundations",
      timing: "M10-M18",
      parties: "Demolition and abatement contractors; earthworks; pile driving; ready-mix and precast suppliers",
      nj: "Meadowlands fill and coastal-plain soils need driven piles and flood hardening. Brownfields need abatement before anything structural starts. Vineland uses precast from Northeast Precast, a local manufacturer.",
      confidence: "reported"
    },
    {
      n: "07",
      name: "Shell & envelope",
      timing: "M14-M24",
      parties: "General contractor; concrete, masonry, steel and roofing trades; acoustic and security subcontractors",
      nj: "The New Jersey signature is adaptive reuse: CoreWeave is retrofitting NEST 11, a former Merck lab building, and adding 108,100 sq ft. New shells are tilt-up or precast, with sound walls and generator enclosures designed for close neighbours.",
      confidence: "verified"
    },
    {
      n: "08",
      name: "MEP & power train",
      timing: "M18-M30",
      parties: "Electrical and mechanical contractors; switchgear, UPS, busway, chiller and generator vendors; utility",
      nj: "This is where the megawatts appear: medium-voltage switchgear, UPS rooms, chillers, closed-loop cooling and, at Vineland, off-grid Bloom Energy fuel cells. Kenilworth keeps a 50 MW substation, cogeneration, chiller and boiler plant from the Merck era.",
      confidence: "reported"
    },
    {
      n: "09",
      name: "Fit-out & GPU installation",
      timing: "M24-M33",
      parties: "Tenant or operator; server OEMs; GPU vendors; liquid-cooling integrators; network and cabling contractors",
      nj: "The building contractor usually hands over a powered shell; the operator fits out racks and GPUs. Nebius installs and manages the GPU fleet at Vineland; CoreWeave fits out its own NEST buildings.",
      confidence: "verified"
    },
    {
      n: "10",
      name: "Commissioning & operations",
      timing: "M30-M36+",
      parties: "Commissioning agent; authority having jurisdiction; utility; facility operators; security and maintenance",
      nj: "New Jersey requires Public Works Contractor Registration for GCs and subcontractors on data-center projects (DCA LFN 2026-13). Permanent staffing is small relative to construction: about 143 jobs at Kenilworth, about 200 at Vineland.",
      confidence: "verified"
    }
  ],

  projects: [
    {
      name: "CoreWeave NEST 11",
      city: "Kenilworth, Union County",
      lat: 40.6865, lon: -74.2925, locPrecision: "site",
      mw: "40 MW planned load (NEST 11) · 250 MW campus reported",
      status: "Under construction",
      cost: "$1.76-1.8B",
      land: "Former Merck HQ; Onyx Equities/Machine Investment Group bought 102-108 acres in 2023 for $187.5M; CoreWeave bought NEST 11 plus 27 acres in Aug 2025 for $322M",
      developer: "CoreWeave, self-developing",
      gc: "Not publicly disclosed",
      power: "Existing 50 MW substation, cogeneration, PSE&G; 31 on-site generators",
      cooling: "Retrofit mechanical plant; chiller and boiler infrastructure reused",
      detail: "392,600 sq ft: 108,100 sq ft new plus 284,500 sq ft retrofit of NEST 11. Construction began mid-September 2025; operational early 2027. First award under Next New Jersey Program - AI: $250M over five years, 143 jobs.",
      confidence: "verified"
    },
    {
      name: "DataOne Vineland (Nebius)",
      city: "Vineland, Cumberland County",
      lat: 39.486, lon: -75.026, locPrecision: "municipality",
      mw: "350 MW campus / 300 MW Nebius",
      status: "First power block operational",
      cost: "Undisclosed",
      land: "DataOne owns the land and develops the campus; land assembly and price not disclosed",
      developer: "DataOne Vineland LLC, build-to-suit for Nebius",
      gc: "Northeast Precast, Vineland (construction lead)",
      power: "On-site off-grid Bloom Energy fuel cells; grid backup",
      cooling: "Closed-loop cooling, about seven Olympic pools of water per year avoided",
      detail: "Nebius is the tenant and installs the GPU fleet. About 200 permanent and 1,000 construction jobs. A $17B Microsoft AI capacity agreement with Nebius underpins the site. Vineland planning-board approval in 2026 followed a January town hall and local backlash.",
      confidence: "verified"
    },
    {
      name: "QTS Piscataway",
      city: "Piscataway, Middlesex County",
      lat: 40.549, lon: -74.464, locPrecision: "municipality",
      mw: "~145 MW across 4 sites",
      status: "Operating with expansion",
      cost: "$1.5B+ community investment (QTS figure)",
      land: "38-acre campus acquired from DuPont Fabros in 2016 for about $125M; adjacent 57-acre site for two more buildings",
      developer: "QTS Realty Trust",
      gc: "Gray (QTS repeat builder; not confirmed for every NJ package)",
      power: "PSE&G; 52 MW existing critical capacity plus 15 MW expansion",
      cooling: "Air-cooled and chilled-water plant; 2 MW on-site solar",
      detail: "The largest operating AI-capable campus in the state by square footage: about 360,000 sq ft. QTS has added 15 MW of critical power and 50,000 sq ft of raised floor, with two further data centers planned on the adjacent land.",
      confidence: "reported"
    },
    {
      name: "Iron Mountain NJE-1",
      city: "Edison, Middlesex County",
      lat: 40.528, lon: -74.395, locPrecision: "site",
      mw: "25.6-30 MW",
      status: "Operating",
      cost: "Undisclosed",
      land: "43-acre purpose-built campus at 3003 Woodbridge Avenue; prior ownership not disclosed",
      developer: "Iron Mountain Data Centers",
      gc: "Not publicly disclosed",
      power: "Utility service; 100% renewable energy contracted",
      cooling: "Purpose-built chilled-water plant",
      detail: "830,000 sq ft, TIA-942 certified, about 30 miles from New York. One of the few large purpose-built, non-retrofit facilities in the state.",
      confidence: "verified"
    },
    {
      name: "Equinix Secaucus campus",
      city: "Secaucus, Hudson County",
      lat: 40.789, lon: -74.056, locPrecision: "site",
      mw: "126 MW across 10 NJ sites",
      status: "Operating with expansion",
      cost: "Undisclosed",
      land: "Assembled campus; individual deeds and prices not public",
      developer: "Equinix",
      gc: "Not publicly disclosed",
      power: "PSE&G; multiple utility feeds and on-site generation",
      cooling: "Chilled water and direct expansion, building by building",
      detail: "NY2, NY3, NY4 and NY6 form the core. NY3 is Equinix's largest site in the New York metro; NY4 is about 339,000 sq ft with 18 MW. This is interconnection and financial-trading load first, AI second.",
      confidence: "reported"
    },
    {
      name: "Digital Realty New Jersey portfolio",
      city: "Clifton, Parsippany and others",
      lat: 40.85, lon: -74.16, locPrecision: "municipality",
      mw: "45 MW across 13 sites",
      status: "Operating",
      cost: "Undisclosed",
      land: "Portfolio and industrial acquisitions over two decades",
      developer: "Digital Realty",
      gc: "Not publicly disclosed",
      power: "PSE&G and JCP&L depending on site",
      cooling: "Mixed legacy and upgraded plants",
      detail: "The widest footprint in the state by site count, but low average density. The portfolio is a retrofit candidate set rather than a single AI campus.",
      confidence: "reported"
    },
    {
      name: "Centersquare EWR3-A",
      city: "Newark/Elizabeth corridor",
      lat: 40.72, lon: -74.19, locPrecision: "metro",
      mw: "55 MW portfolio",
      status: "Operating",
      cost: "Undisclosed",
      land: "Former Cyxtera/Evoque portfolio",
      developer: "Centersquare",
      gc: "Not publicly disclosed",
      power: "PSE&G",
      cooling: "Legacy colocation plant",
      detail: "Part of an eight-site, 55 MW New Jersey portfolio. EWR3-A is the densest asset in that estate.",
      confidence: "reported"
    },
    {
      name: "CyrusOne NYM1",
      city: "Somerset, Somerset County",
      lat: 40.538, lon: -74.5457, locPrecision: "site",
      mw: "40 MW",
      status: "Operating",
      cost: "Undisclosed",
      land: "Not disclosed",
      developer: "CyrusOne",
      gc: "Not publicly disclosed",
      power: "PSE&G",
      cooling: "Chilled water",
      detail: "800 Cottontail Lane, Somerset (CyrusOne site page): 430,000 sq ft, 23 MW total IT. Second NJ site NYM2 Totowa: 6 MW critical IT per CyrusOne.",
      confidence: "reported"
    },
    {
      name: "T-Mobile Parsippany",
      city: "Parsippany, Morris County",
      lat: 40.86, lon: -74.42, locPrecision: "site",
      mw: "40 MW portfolio",
      status: "Operating",
      cost: "Undisclosed",
      land: "Corporate campus",
      developer: "T-Mobile",
      gc: "Not publicly disclosed",
      power: "JCP&L",
      cooling: "Enterprise-grade plant",
      detail: "EPA registry lists 4 Sylvan Way as a wireless switching/regional office facility, not a commercial colo. The 40 MW figure circulating in trackers is unconfirmed (one tracker withdrew its listing Nov 2026); HQ building marketed for sale ~$16M.",
      confidence: "reported"
    },
    {
      name: "CoreWeave Edison",
      city: "Edison, Middlesex County",
      lat: 40.52, lon: -74.4, locPrecision: "municipality",
      mw: "100 MW",
      status: "Under construction",
      cost: "Undisclosed",
      land: "Not disclosed",
      developer: "CoreWeave",
      gc: "Not publicly disclosed",
      power: "PSE&G",
      cooling: "Not disclosed",
      detail: "Reported as a 100 MW AI build in the Edison cluster, separate from Kenilworth. This is the site most in need of primary confirmation.",
      confidence: "reported"
    }
  ],

  land: [
    {
      site: "Kenilworth NEST",
      prior: "Merck & Co. research HQ, 2000 Galloping Hill Road; about 102-108 acres, 2M sq ft, 9 buildings",
      assembled: "Onyx Equities + Machine Investment Group, 2023, $187.5M",
      now: "CoreWeave, Aug 2025, $322M for NEST 11 plus 27 acres",
      broker: "Newmark represented the sellers; Cushman & Wakefield the buyer",
      confidence: "verified"
    },
    {
      site: "DataOne Vineland",
      prior: "Industrial and agricultural land in Vineland",
      assembled: "DataOne Vineland LLC",
      now: "DataOne retains ownership; Nebius is tenant under a build-to-suit",
      broker: "Not disclosed",
      confidence: "reported"
    },
    {
      site: "QTS Piscataway",
      prior: "DuPont Fabros 38-acre campus",
      assembled: "QTS acquired the operating campus in 2016 for about $125M",
      now: "QTS owns and is expanding onto an adjacent 57-acre site",
      broker: "Not disclosed",
      confidence: "verified"
    },
    {
      site: "Iron Mountain NJE-1",
      prior: "43-acre industrial parcel, 3003 Woodbridge Avenue, Edison",
      assembled: "Iron Mountain",
      now: "Iron Mountain owns and operates",
      broker: "Not disclosed",
      confidence: "reported"
    },
    {
      site: "Equinix Secaucus",
      prior: "Meadowlands industrial and telecom parcels",
      assembled: "Equinix over multiple transactions",
      now: "Equinix owns the campus",
      broker: "Not disclosed",
      confidence: "reported"
    },
    {
      site: "Digital Realty NJ",
      prior: "Telecom and industrial buildings",
      assembled: "Digital Realty portfolio acquisitions",
      now: "Digital Realty owns",
      broker: "Not disclosed",
      confidence: "reported"
    }
  ],

  policy: [
    {
      date: "7 Jul 2026",
      instrument: "Data Center Fair Share Act, A796/S731, P.L.2026, c.32",
      effect: "Facilities over 50 MW (BPU may set a lower threshold) must guarantee payment for at least 85% of requested power for 10 years, take a separate rate class, accept priority curtailment before residential customers, and commit to demand flexibility.",
      status: "Signed by Gov. Sherrill"
    },
    {
      date: "7 Jul 2026",
      instrument: "Transition rule",
      effect: "Projects approved before the signing date are exempt only from the financial-guarantee, deposit and study-cost provisions, and only for megawatts already approved.",
      status: "In force"
    },
    {
      date: "19 Oct 2026",
      instrument: "BPU RFI, Docket No. EO26080463",
      effect: "Starts the rulemaking. Standards are due within 12 months; utility tariffs within 180 days. The RFI asks how to define large load, how to value flexibility and how to allocate cost.",
      status: "Open"
    },
    {
      date: "2026",
      instrument: "DCA Local Finance Notice 2026-13",
      effect: "General contractors and subcontractors on data-center projects must hold Public Works Contractor Registration (PWCR).",
      status: "In force"
    },
    {
      date: "2025-2029",
      instrument: "Next New Jersey Program - AI",
      effect: "$500M from the Aspire/Emerge programs. Minimum $100M investment and 100 jobs. Applications accepted through 1 March 2029. CoreWeave's $250M award was the first.",
      status: "Open"
    },
    {
      date: "Ongoing",
      instrument: "Municipal zoning",
      effect: "At least 110 municipalities had banned data centers by 20 October 2026, according to the Pinelands Alliance. Approval is therefore a town-by-town exercise.",
      status: "Fragmented"
    }
  ],

  opposition: [
    {
      place: "Kenilworth",
      trigger: "$1.8B, 400,000 sq ft conversion; 31 backup generators; noise and grid load",
      what: "Residents rallied against the project and pressed the borough over sound, emissions and the scale of the tax credit.",
      status: "Construction continues; opposition ongoing"
    },
    {
      place: "Vineland",
      trigger: "350 MW campus; water use; land conversion; pace of approval",
      what: "A 21 January town hall drew residents who said they had not been kept informed. The planning board approved the project, then local backlash continued.",
      status: "Approved; first power block operating"
    },
    {
      place: "Statewide",
      trigger: "Utility cost allocation and generator emissions",
      what: "The Fair Share Act is the legislative response. Municipal bans are the local response. Both now shape where the next project can go.",
      status: "Ongoing"
    }
  ],

  sources: [
    { name: "ElectricChoice - New Jersey data centers, 128 facilities across 16 counties", url: "https://www.electricchoice.com/datacenters/new-jersey/" },
    { name: "Cleanview - New Jersey data center tracker", url: "https://cleanview.co/data-centers/new-jersey" },
    { name: "usdatamap - New Jersey, 35 facilities", url: "https://usdatamap.com/state/NJ" },
    { name: "RE-NJ - CoreWeave begins $1.8B Kenilworth project", url: "https://re-nj.com/coreweave-begins-1-8-billion-data-center-project-in-kenilworth-landing-first-award-under-new-eda-tax-credit-program/" },
    { name: "CoreWeave - Kenilworth, NJ AI data center", url: "https://www.coreweave.com/ai-data-center-development/kenilworth-new-jersey" },
    { name: "Nebius - Vineland, New Jersey project site", url: "https://nebius.com/vinelandnj" },
    { name: "NJBIZ - CoreWeave acquires NEST data center from Onyx", url: "https://njbiz.com/coreweave-acquires-nest-data-center-onyx/" },
    { name: "Iron Mountain - NJE-1 Edison", url: "https://www.ironmountain.com/data-centers/locations/na/new-jersey" },
    { name: "QTS - Piscataway expansion", url: "https://q.com/resources/15mw-of-data-center-expansion-space-in-piscataway-new-jersey/" },
    { name: "PSE&G - Data center construction services", url: "https://nj.pseg.com/businessandcontractorservices/constructionandrenovationservices/datacenters" },
    { name: "PJM - 2026 PSE&G load forecast documentation", url: "https://www.pjm.com/-/media/DotCom/planning-res-adeq/load-forecast/pseg-documentation.pdf" },
    { name: "NJ BPU - Data Center Fair Share Act RFI, EO26080463", url: "https://www.nj.gov/bpu/pdf/publicnotice/Webposting-Notice-EO26080463-%20Data%20Center%20Fair%20Share%20Act%20RFI.pdf" },
    { name: "Sills Cummis - Five issues under the Fair Share Act", url: "https://www.redevelopnj.com/2026/10/new-jerseys-data-center-fair-share-act-five-issues-developers-and-contractors-should-address-now.html" },
    { name: "Pinelands Alliance - DataOne Vineland town hall", url: "https://pinelandsalliance.org/dataone-vineland-town-hall/" }
  ]
};
