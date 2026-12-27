/* ============================================================================
   STATE-WISE LAYER — all 50 states + DC
   ----------------------------------------------------------------------------
   Two different numbers live here, and they must not be added together:

   1. OPERATING ESTATE (facilities, twh)
      Count of commercial data centers and annual electricity consumption,
      from ElectricChoice's U.S. Data Center Tracker (Oct 2026 cut).
      Estimated IT load is DERIVED:  MW ~= TWh * 175.4
      ( = 1 TWh / 8,760 h = 114 MW average draw, / 0.65 average utilisation )

   2. BUILD PIPELINE (projects)
      Building-level project count from Cleanview's U.S. tracker
      (operating + under construction + planned), Nov 2026 cut.
      A "project" is a building, so it is NOT a campus count.

   Flagship campus MW figures are ANNOUNCED full build-out, not energised load.
   ========================================================================== */

window.STATE_SOURCES = [
  {
    name: "ElectricChoice — U.S. Data Center Tracker",
    url: "https://www.electricchoice.com/datacenters/",
    note: "Facility counts and annual TWh by state, October 2026 cut. Basis for the derived MW estimate."
  },
  {
    name: "Cleanview — AI Data Centers Being Built and Planned",
    url: "https://cleanview.co/data-centers/us",
    note: "Building-level project counts by state (operating + under construction + planned), 3 Nov 2026 cut."
  },
  {
    name: "CBRE — North America Data Center Trends H1 2026",
    url: "https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026",
    note: "Primary-market inventory, 7,481 MW under construction, 80.4% preleased."
  },
  {
    name: "JLL — North America Data Center Report, Midyear 2026",
    url: "https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers",
    note: "66+ GW under construction across North America; state-level market colour."
  },
  {
    name: "iRecruit — U.S. Data Center Expansion by Region",
    url: "https://www.irecruit.co/insights/us-data-center-expansion-by-region",
    note: "Regional construction labour and trade-package context."
  },
  {
    name: "Amundson Group — Data Center Construction Boom States 2026",
    url: "https://amundsongroup.com/data-center-construction-boom-states-2026/",
    note: "State-level construction activity and contractor presence."
  },
  {
    name: "Apollo Technical — Data Center Map",
    url: "https://www.apollotechnical.com/data-center-map/",
    note: "Cross-check on facility locations and metro clusters."
  },
  {
    name: "U.S. Census Bureau / us-atlas — state boundary geometry",
    url: "https://github.com/topojson/us-atlas",
    note: "Albers USA state outlines used by the geographic map, pre-projected and embedded in usmap.js."
  }
];

window.STATES = {
  /* Derivation shown in the UI so the number is never a black box. */
  formula: {
    label: "Estimated IT load",
    expression: "MW ≈ TWh × 175.4",
    detail: "1 TWh ÷ 8,760 h = 114 MW average draw; ÷ 0.65 average utilisation = 175.4 MW of nameplate IT load per TWh/year."
  },

  list: [
    {
      code: "AL", name: "Alabama", region: "Southeast", col: 6, row: 5,
      facilities: 29, twh: 0.6, projects: 32, tier: 3,
      operators: ["Google", "Meta", "regional colos"],
      flagships: ["Google Jackson County", "Meta Huntsville"],
      gcs: ["Brasfield & Gorrie", "Robins & Morton", "Turner"],
      grid: "TVA / Alabama Power",
      incentives: "TVA large-load tariff; state and county abatements",
      water: "Moderate",
      constraint: "TVA capacity allocation and a thin industrial-labour pool outside Birmingham–Huntsville.",
      geology: "Tennessee Valley karst and residual clay. Drilled shafts to rock, rock-anchored mat slabs, sinkhole grouting.",
      method: "Precast wall panels on a structural steel frame; central utility plant built as a separate package."
    },
    {
      code: "AK", name: "Alaska", region: "West", col: 0, row: 0,
      facilities: 7, twh: 0.1, projects: 1, tier: 4,
      operators: ["regional colos", "oil & gas IT"],
      flagships: ["No AI-scale campus"],
      gcs: ["local general contractors"],
      grid: "Railbelt utilities / Alaska Energy Authority",
      incentives: "No data-center-specific incentive",
      water: "Low",
      constraint: "Islanded grids, no competitive fibre path south, and permafrost construction cost.",
      geology: "Permafrost and seismic Zone 3. Elevated slab-on-grade with thermosyphons, insulated footings, moment frames.",
      method: "Modular/prefab imported by sea; short build season drives enclosed-site construction."
    },
    {
      code: "AZ", name: "Arizona", region: "West", col: 1, row: 4,
      facilities: 89, twh: 10.5, projects: 198, tier: 1,
      operators: ["Google", "Microsoft", "Meta", "AWS", "QTS", "Vantage", "Aligned", "CyrusOne"],
      flagships: ["Microsoft Goodyear", "Google Mesa", "QTS Phoenix", "Vantage Buckeye 1.8 GW", "Hassayampa 1.5 GW"],
      gcs: ["DPR Construction", "Whiting-Turner", "Hensel Phelps", "Sundt", "McCarthy"],
      grid: "APS / SRP / Palo Verde nuclear",
      incentives: "Transaction privilege tax exemption for qualifying data centers",
      water: "High",
      constraint: "Groundwater in the Phoenix AMA and APS/SRP load-growth queues; water-cooled designs face permit friction.",
      geology: "Alluvial basin with caliche horizons. Spread footings on aggregate piers, caliche ripping, high-ambient air-cooled chiller plants.",
      method: "Fast-track tilt-up and precast; dual-fed 230/500 kV substations built concurrently with the shell."
    },
    {
      code: "AR", name: "Arkansas", region: "Southeast", col: 4, row: 4,
      facilities: 20, twh: 0.3, projects: 11, tier: 4,
      operators: ["regional colos", "Entergy large-load pipeline"],
      flagships: ["No AI-scale campus energised"],
      gcs: ["Nabholz", "CDI Contractors"],
      grid: "MISO / Entergy Arkansas",
      incentives: "Arkansas data center sales-tax exemption (qualifying investment)",
      water: "Moderate",
      constraint: "Limited fibre diversity and a small pool of mission-critical electricians.",
      geology: "Mississippi embayment alluvium, high water table. Deep driven piles, flood-resistant pad elevations.",
      method: "Steel frame with insulated metal panels; tornado hardening on envelope and roof screens."
    },
    {
      code: "CA", name: "California", region: "West", col: 0, row: 3,
      facilities: 245, twh: 11, projects: 113, tier: 1,
      operators: ["Google", "Meta", "AWS", "Apple", "Equinix", "Digital Realty", "Vantage", "CoreWeave"],
      flagships: ["Google Sunnyvale / Mountain View", "Meta Menlo Park", "AWS Santa Clara", "Vantage Santa Clara"],
      gcs: ["DPR Construction", "Devcon", "Hensel Phelps", "Rudolph & Sletten"],
      grid: "CAISO / PG&E / SCE / SDG&E",
      incentives: "No broad data-center abatement; local enterprise-zone deals only",
      water: "High",
      constraint: "Interconnection queue and CEQA litigation are the binding constraints, not land.",
      geology: "Seismic Zones 3–4, liquefaction-prone bay fill. Base isolation or moment frames, deep piles, tied diaphragm walls.",
      method: "Dense urban infill: secant piles, top-down excavation, off-site modular MEP to shrink site duration."
    },
    {
      code: "CO", name: "Colorado", region: "West", col: 2, row: 3,
      facilities: 49, twh: 1.8, projects: 39, tier: 2,
      operators: ["Vantage", "Aligned", "Stack Infrastructure", "CoreSite", "Google"],
      flagships: ["Vantage Colorado Springs", "Stack Denver"],
      gcs: ["Hensel Phelps", "GH Phipps", "Mortenson"],
      grid: "WECC / Xcel Energy Colorado",
      incentives: "Colorado rural-jump-start and local property abatements",
      water: "High",
      constraint: "Front Range water rights and Xcel's coal-to-renewables transition timeline.",
      geology: "Expansive claystone and Pierre shale. Drilled piers, over-excavation and lime treatment, frost-depth footings.",
      method: "Precast envelope; air-cooled or hybrid plant because water rights are hard to secure."
    },
    {
      code: "CT", name: "Connecticut", region: "Northeast", col: 10, row: 3,
      facilities: 15, twh: 1, projects: 7, tier: 4,
      operators: ["Equinix", "Digital Realty", "CloudHQ"],
      flagships: ["Equinix NY/CT metro footprint"],
      gcs: ["Whiting-Turner", "Turner"],
      grid: "ISO-NE / Eversource",
      incentives: "No data-center-specific abatement",
      water: "Low",
      constraint: "ISO-NE capacity prices and a land market with almost no industrial inventory.",
      geology: "Glacial till over bedrock. Rock anchors and ledge excavation, high groundwater in coastal towns.",
      method: "Multi-storey urban retrofit and infill; rooftop cooling, sound walls, diesel-free reserve."
    },
    {
      code: "DE", name: "Delaware", region: "Northeast", col: 9, row: 3,
      facilities: 7, twh: 0.4, projects: 0, tier: 4,
      operators: ["Equinix", "Digital Realty"],
      flagships: ["No AI-scale campus"],
      gcs: ["regional contractors"],
      grid: "PJM / Delmarva Power",
      incentives: "Delaware data center tax incentive (limited)",
      water: "Moderate",
      constraint: "Very small developable land bank and PJM interconnection congestion.",
      geology: "Coastal plain sands and marine clay. Driven piles, high water table, flood-plain avoidance.",
      method: "Small-footprint colocation; enclosure and utility work dominate over structural scope."
    },
    {
      code: "DC", name: "District of Columbia", region: "Northeast", col: 8, row: 4,
      facilities: 10, twh: 0.3, projects: 0, tier: 3,
      operators: ["Equinix", "Digital Realty", "CloudHQ", "Iron Mountain"],
      flagships: ["Equinix DC campus", "Digital Realty Summit"],
      gcs: ["Whiting-Turner", "HITT Contracting"],
      grid: "PJM / Pepco",
      incentives: "No abatement; historic-preservation review is a factor",
      water: "Moderate",
      constraint: "Land scarcity, substation lead times and District permitting; new capacity leaks to Loudoun and Prince William.",
      geology: "Potomac riverfront fill and bluffs. Deep foundations, flood walls, vibration control for fibre routes.",
      method: "Multi-storey downtown colocation; reinforced roof for cooling plant, acoustic and blast hardening."
    },
    {
      code: "FL", name: "Florida", region: "Southeast", col: 8, row: 6,
      facilities: 175, twh: 4.2, projects: 25, tier: 2,
      operators: ["Equinix", "Digital Realty", "CyrusOne", "Compass", "EdgeConneX"],
      flagships: ["Compass Miami", "CyrusOne Orlando", "Equinix MI campus"],
      gcs: ["Holder Construction", "Brasfield & Gorrie", "Suffolk"],
      grid: "FRCC / FPL / Duke Energy Florida",
      incentives: "Florida data center sales-tax exemption",
      water: "Moderate",
      constraint: "Hurricane exposure and a utility load-growth queue dominated by FPL.",
      geology: "Limestone karst with high water table. Driven piles, void grouting, elevated mechanical platforms.",
      method: "Hurricane-hardened envelope to 180 mph, floodable ground floor, generators above design flood."
    },
    {
      code: "GA", name: "Georgia", region: "Southeast", col: 7, row: 5,
      facilities: 232, twh: 9, projects: 251, tier: 1,
      operators: ["Meta", "Google", "AWS", "Microsoft", "QTS", "Switch"],
      flagships: ["Meta Fairwater Atlanta 1.5 GW", "QTS Excalibur 859 MW", "OpenAI Camelia 3.2 GW", "Bunkhouse 1,830 MW", "Google Douglas County"],
      gcs: ["DPR Construction", "Holder Construction", "Brasfield & Gorrie", "McCarthy", "Whiting-Turner"],
      grid: "Georgia Power / Southern Company",
      incentives: "Sales-and-use tax exemption plus quality-jobs credits",
      water: "Moderate",
      constraint: "Georgia PSC load approvals and Atlanta-area transmission; legacy moratorium politics still shape siting.",
      geology: "Piedmont granite under red clay. Rock excavation, mat slabs on rock, stormwater management on clay.",
      method: "Mass-graded campus pads, tilt-up shells, on-site 230 kV switchyard built as a separate early package."
    },
    {
      code: "HI", name: "Hawaii", region: "West", col: 0, row: 6,
      facilities: 8, twh: 0.1, projects: 0, tier: 4,
      operators: ["DR Fortress", "Hawaiian Telcom"],
      flagships: ["No AI-scale campus"],
      gcs: ["local contractors"],
      grid: "HECO (islanded)",
      incentives: "No data-center abatement",
      water: "Low",
      constraint: "Islanded grids, imported fuel, and no subsea route with spare capacity.",
      geology: "Basalt and coral fill, seismic and salt-air corrosion. Hardened envelope, stainless hardware, raised plinths.",
      method: "Containerised and modular capacity; everything ships in, so schedule is set by barge logistics."
    },
    {
      code: "ID", name: "Idaho", region: "West", col: 1, row: 1,
      facilities: 11, twh: 0.2, projects: 9, tier: 4,
      operators: ["Meta", "Micron", "regional colos"],
      flagships: ["Meta Kuna"],
      gcs: ["Hensel Phelps", "Hoffman Construction"],
      grid: "WECC / Idaho Power",
      incentives: "Idaho sales-tax exemption for qualifying data centers",
      water: "Moderate",
      constraint: "Idaho Power's coal exit and limited transmission into the Treasure Valley.",
      geology: "Snake River Plain basalt. Rock excavation and blasting, seismic bracing, frost-depth footings.",
      method: "Precast and tilt-up; evaporative cooling viable in the dry high-desert climate."
    },
    {
      code: "IL", name: "Illinois", region: "Midwest", col: 5, row: 2,
      facilities: 223, twh: 12, projects: 153, tier: 1,
      operators: ["Microsoft", "Meta", "Google", "CyrusOne", "Digital Realty", "Stack", "Aligned"],
      flagships: ["Microsoft Chicago (Downers Grove)", "Meta DeKalb", "CyrusOne Aurora", "Stack Elk Grove"],
      gcs: ["Turner", "Mortenson", "Clayco", "Power Construction"],
      grid: "PJM / ComEd",
      incentives: "Illinois data center sales-tax exemption (qualifying capex and jobs)",
      water: "Low",
      constraint: "ComEd capacity in the Chicago collar counties and PJM's tightened capacity market.",
      geology: "Glacial till over dolomite. Caissons to bedrock, frost-depth footings, dewatering for deep basements.",
      method: "Data center alley in the suburbs: tilt-up shells, dedicated 345 kV interconnection, Lake Michigan water for cooling."
    },
    {
      code: "IN", name: "Indiana", region: "Midwest", col: 6, row: 2,
      facilities: 41, twh: 2, projects: 158, tier: 1,
      operators: ["AWS", "Meta", "Google", "Microsoft", "Digital Crossroad"],
      flagships: ["AWS New Carlisle 2,202 MW", "AWS Jeffersonville 1,739 MW", "Meta Jeffersonville", "Google Fort Wayne"],
      gcs: ["Turner", "Holder Construction", "Mortenson", "Wilhelm"],
      grid: "MISO / NIPSCO / AES Indiana",
      incentives: "Indiana data center exemption (sales/use and property tax)",
      water: "Low",
      constraint: "NIPSCO and AES generation adequacy plus MISO's long interconnection queue.",
      geology: "Glacial till, high water table in the north. Driven piles and ground improvement, frost-depth footings.",
      method: "Greenfield mega-pads with on-site generation; precast shells and 345 kV substations built in parallel."
    },
    {
      code: "IA", name: "Iowa", region: "Midwest", col: 4, row: 2,
      facilities: 62, twh: 3.8, projects: 96, tier: 2,
      operators: ["Meta", "Google", "Microsoft", "Apple"],
      flagships: ["Meta Altoona", "Google Council Bluffs", "Microsoft West Des Moines", "Apple Waukee"],
      gcs: ["Mortenson", "Turner", "Ryan Companies"],
      grid: "MISO / MidAmerican Energy",
      incentives: "Iowa data center property-tax exemption",
      water: "Low",
      constraint: "Wind curtailment limits new renewable supply; Des Moines water re-use is the other bottleneck.",
      geology: "Glacial till and loess. Aggregate piers, frost-depth foundations, minimal rock.",
      method: "Low-cost greenfield build with heavy wind PPA backing; tilt-up shells and air-cooled plants."
    },
    {
      code: "KS", name: "Kansas", region: "Midwest", col: 3, row: 4,
      facilities: 22, twh: 0.4, projects: 26, tier: 3,
      operators: ["Digital Realty", "QTS", "regional colos"],
      flagships: ["Digital Realty Astra (2 GW planned)"],
      gcs: ["McCarthy", "JE Dunn"],
      grid: "SPP / Evergy",
      incentives: "Kansas data center sales-tax exemption (qualifying investment)",
      water: "Moderate",
      constraint: "SPP interconnection queue and a thin 345 kV backbone west of Kansas City.",
      geology: "Flint Hills limestone under expansive clay. Rock excavation, drilled piers, shrink-swell mitigation.",
      method: "Greenfield pad with on-site substation; precast shells sized for phased hall delivery."
    },
    {
      code: "KY", name: "Kentucky", region: "Southeast", col: 5, row: 3,
      facilities: 22, twh: 0.6, projects: 30, tier: 3,
      operators: ["Meta", "AWS", "regional colos"],
      flagships: ["Meta Bowling Green", "Paducah 1.8 GW (planned)"],
      gcs: ["Turner", "Gray Construction"],
      grid: "PJM / LG&E and KU",
      incentives: "Kentucky data center exemption (sales/use and property)",
      water: "Moderate",
      constraint: "Coal-retirement timing and PJM capacity prices; karst limits where you can put a pad.",
      geology: "Karst limestone. Rock sockets, sinkhole detection and grouting, stormwater injection controls.",
      method: "Coal-site redevelopment for the large projects; precast envelope on drilled piers."
    },
    {
      code: "LA", name: "Louisiana", region: "Southeast", col: 4, row: 5,
      facilities: 22, twh: 0.5, projects: 42, tier: 1,
      operators: ["Meta"],
      flagships: ["Meta Hyperion, Richland Parish — 5 GW announced (6.5 GW pipeline)"],
      gcs: ["Turner (reported)", "DPR (reported)"],
      grid: "MISO / Entergy Louisiana",
      incentives: "Louisiana Quality Jobs plus the data center incentive",
      water: "High",
      constraint: "Entergy must build gigawatts of new generation; wetlands permitting and hurricane exposure slow the site.",
      geology: "Mississippi alluvium with 30–60 m of soft clay. Driven piles 30 m+, elevated platforms, flood hardening.",
      method: "One of the largest single construction sites on earth: 4,000+ peak trades, on-site gas generation, dedicated 500 kV."
    },
    {
      code: "ME", name: "Maine", region: "Northeast", col: 10, row: 0,
      facilities: 8, twh: 0.1, projects: 3, tier: 4,
      operators: ["regional colos"],
      flagships: ["No AI-scale campus"],
      gcs: ["local contractors"],
      grid: "ISO-NE / Central Maine Power",
      incentives: "No data-center-specific abatement",
      water: "Low",
      constraint: "Limited transmission and a very small industrial labour pool.",
      geology: "Bedrock and glacial till. Rock anchors, frost-depth foundations, ledge excavation.",
      method: "Small prefabricated halls; cold-climate envelope and snow-load design dominate."
    },
    {
      code: "MD", name: "Maryland", region: "Northeast", col: 8, row: 3,
      facilities: 22, twh: 0.9, projects: 23, tier: 2,
      operators: ["AWS", "Aligned", "Quantum Loophole", "Iron Mountain"],
      flagships: ["Quantum Loophole Frederick", "Aligned Ashburn-adjacent"],
      gcs: ["Whiting-Turner", "HITT Contracting", "DPR Construction"],
      grid: "PJM / BGE / Pepco",
      incentives: "Maryland data center sales-tax exemption",
      water: "Moderate",
      constraint: "PJM capacity and Chesapeake Bay stormwater rules; western Maryland is the growth valve.",
      geology: "Piedmont-to-coastal-plain transition. Rock excavation west, marine clay and piles east.",
      method: "Campus pads on former quarry and industrial land; precast shells with underground duct banks."
    },
    {
      code: "MA", name: "Massachusetts", region: "Northeast", col: 10, row: 2,
      facilities: 34, twh: 1.1, projects: 10, tier: 3,
      operators: ["Equinix", "Digital Realty", "Iron Mountain", "Markley"],
      flagships: ["Iron Mountain Northborough", "Equinix Boston metro"],
      gcs: ["Turner", "Suffolk", "Consigli"],
      grid: "ISO-NE / Eversource / National Grid",
      incentives: "No broad abatement; local tax agreements only",
      water: "Low",
      constraint: "ISO-NE capacity, Boston land costs and municipal siting opposition.",
      geology: "Glacial till over bedrock; Boston backfill. Rock excavation, high water table, vibration limits.",
      method: "Urban multi-storey colocation; sound attenuation, rooftop plant, no on-site fossil generation."
    },
    {
      code: "MI", name: "Michigan", region: "Midwest", col: 6, row: 1,
      facilities: 34, twh: 1.1, projects: 20, tier: 2,
      operators: ["Google", "Microsoft", "Switch", "regional colos"],
      flagships: ["Google (reported)", "Stargate Michigan (reported)"],
      gcs: ["Turner", "Walbridge", "Barton Malow"],
      grid: "MISO / DTE Energy / Consumers Energy",
      incentives: "Michigan data center exemption (qualifying investment)",
      water: "Low",
      constraint: "DTE capacity adequacy and a transmission build-out lag in the southeast.",
      geology: "Glacial till over sandstone. Driven piles, frost-depth footings, dewatering in the southeast.",
      method: "Brownfield and greenfield mix; precast shells, closed-loop cooling to limit water draw."
    },
    {
      code: "MN", name: "Minnesota", region: "Midwest", col: 4, row: 1,
      facilities: 40, twh: 1.5, projects: 53, tier: 2,
      operators: ["Meta", "Google", "Microsoft"],
      flagships: ["Meta Rosemount", "Google (reported)"],
      gcs: ["Mortenson", "Ryan Companies", "Kraus-Anderson"],
      grid: "MISO / Xcel Energy",
      incentives: "Minnesota data center exemption (sales tax)",
      water: "Low",
      constraint: "Xcel resource adequacy and the state's clean-energy standard timing.",
      geology: "Glacial till and bedrock. Drilled shafts, frost-depth foundations, insulated slabs.",
      method: "Cold-climate design: economisers most of the year, snow-load roof, heated walkways."
    },
    {
      code: "MS", name: "Mississippi", region: "Southeast", col: 5, row: 5,
      facilities: 19, twh: 0.3, projects: 40, tier: 2,
      operators: ["xAI", "AWS", "regional colos"],
      flagships: ["xAI Southaven — 2 GW"],
      gcs: ["Turner", "Yates Construction"],
      grid: "TVA / Entergy Mississippi",
      incentives: "Mississippi data center incentive (sales/use and property)",
      water: "Moderate",
      constraint: "TVA allocation and New Madrid seismic detailing; local workforce is thin.",
      geology: "Loess bluffs and alluvium over the New Madrid zone. Deep piles, seismic bracing, liquefaction mitigation.",
      method: "Fast-track gas-turbine-backed campus; modular skids and rented gensets to compress schedule."
    },
    {
      code: "MO", name: "Missouri", region: "Midwest", col: 4, row: 3,
      facilities: 37, twh: 1.2, projects: 92, tier: 2,
      operators: ["Meta", "Google", "AWS"],
      flagships: ["Meta Kansas City", "Google Kansas City"],
      gcs: ["McCarthy", "JE Dunn", "Burns & McDonnell"],
      grid: "MISO / Evergy / Ameren Missouri",
      incentives: "Missouri data center exemption (sales/use)",
      water: "Moderate",
      constraint: "MISO queue and Ameren's generation mix; karst in the south.",
      geology: "Limestone and clay, karst in the Ozarks. Rock excavation, void grouting, drilled piers.",
      method: "Greenfield mega-pad with on-site switchyard; design-build MEP to hit energisation dates."
    },
    {
      code: "MT", name: "Montana", region: "West", col: 2, row: 1,
      facilities: 13, twh: 0.2, projects: 3, tier: 4,
      operators: ["regional colos", "crypto conversions"],
      flagships: ["No AI-scale campus energised"],
      gcs: ["local contractors"],
      grid: "WECC / NorthWestern Energy",
      incentives: "No data-center-specific abatement",
      water: "Low",
      constraint: "Very small load pocket and long transmission distances.",
      geology: "Mountain bedrock and alluvium. Rock anchors, seismic detailing, frost-depth foundations.",
      method: "Modular capacity in converted industrial shells; limited by winter build season."
    },
    {
      code: "NE", name: "Nebraska", region: "Midwest", col: 3, row: 3,
      facilities: 40, twh: 2.1, projects: 30, tier: 3,
      operators: ["Google", "Meta", "regional colos"],
      flagships: ["Google Papillion (reported)"],
      gcs: ["JE Dunn", "Kiewit"],
      grid: "SPP / OPPD",
      incentives: "Nebraska data center sales-tax exemption",
      water: "Low",
      constraint: "OPPD generation adequacy and limited 345 kV capacity into Omaha.",
      geology: "Glacial till and loess. Aggregate piers, frost-depth footings, minimal rock.",
      method: "Public-power partnership model; greenfield pad with utility-built substation."
    },
    {
      code: "NV", name: "Nevada", region: "West", col: 1, row: 2,
      facilities: 45, twh: 2.8, projects: 81, tier: 1,
      operators: ["Google", "Meta", "AWS", "Switch", "Tract", "QTS"],
      flagships: ["Switch Citadel", "Google Storey County", "Tract Sparks 2 GW", "Silver Springs 1.6 GW"],
      gcs: ["DPR Construction", "Whiting-Turner", "Suffolk", "McCarthy"],
      grid: "WECC / NV Energy",
      incentives: "Nevada data center abatement (sales and property tax)",
      water: "High",
      constraint: "Water rights and NV Energy's generation build-out; Storey County saturation.",
      geology: "Basin alluvium and caliche. Aggregate piers, caliche ripping, seismic bracing, air-cooled plants.",
      method: "Desert greenfield build; waterless cooling is effectively mandatory for new permits."
    },
    {
      code: "NH", name: "New Hampshire", region: "Northeast", col: 10, row: 1,
      facilities: 12, twh: 0.2, projects: 0, tier: 4,
      operators: ["regional colos"],
      flagships: ["No AI-scale campus"],
      gcs: ["local contractors"],
      grid: "ISO-NE / Eversource",
      incentives: "No data-center-specific abatement",
      water: "Low",
      constraint: "Transmission into the state and a small permitting staff.",
      geology: "Bedrock and glacial till. Rock excavation, frost-depth foundations.",
      method: "Small-scale colocation and enterprise halls; envelope dominates cost."
    },
    {
      code: "NJ", name: "New Jersey", region: "Northeast", col: 9, row: 2,
      facilities: 128, twh: 2.2, projects: 28, tier: 2,
      operators: ["Equinix", "Digital Realty", "CoreWeave", "QTS", "Nebius", "Iron Mountain", "CyrusOne", "Centersquare"],
      flagships: ["CoreWeave Kenilworth 250 MW", "DataOne/Nebius Vineland 350 MW", "QTS Piscataway ~145 MW", "Iron Mountain Edison"],
      gcs: ["Whiting-Turner", "Turner", "Structure Tone", "HITT Contracting", "Gray"],
      grid: "PJM / PSE&G / JCP&L / Atlantic City Electric",
      incentives: "Next New Jersey Program - AI ($500M, first award CoreWeave $250M) plus BRRAG/Grow NJ",
      water: "Moderate",
      constraint: "PJM interconnection, 110+ municipal bans, Fair Share Act cost guarantees and Meadowlands land cost.",
      geology: "Coastal plain and Meadowlands fill. Driven piles, high water table, flood hardening; brownfield abatement on pharma and industrial sites.",
      method: "Adaptive reuse of pharma and telecom shells plus infill; driven piles, sound walls, closed-loop cooling and on-site generation."
    },
    {
      code: "NM", name: "New Mexico", region: "West", col: 2, row: 4,
      facilities: 23, twh: 1.6, projects: 21, tier: 1,
      operators: ["Meta", "Microsoft", "AWS"],
      flagships: ["Meta Los Lunas", "Stargate Jupiter 2,450 MW", "Lea County 7 GW"],
      gcs: ["DPR Construction", "Hensel Phelps", "Sundt"],
      grid: "WECC / PNM",
      incentives: "New Mexico data center gross-receipts deduction",
      water: "High",
      constraint: "PNM generation and water in the Middle Rio Grande basin; Lea County is oil-and-gas power territory.",
      geology: "High-desert alluvium and basalt. Spread footings, caliche excavation, air-cooled or closed-loop cooling.",
      method: "Very large greenfield pads with dedicated generation; precast shells and 345 kV interconnection."
    },
    {
      code: "NY", name: "New York", region: "Northeast", col: 8, row: 1,
      facilities: 192, twh: 4.5, projects: 48, tier: 2,
      operators: ["Google", "Meta", "AWS", "Equinix", "Digital Realty"],
      flagships: ["Google New York metro", "Meta New York metro", "Equinix NY metro"],
      gcs: ["Turner", "Structure Tone", "Suffolk", "Whiting-Turner"],
      grid: "NYISO / Con Edison / National Grid",
      incentives: "New York data center exemption (sales tax) plus local PILOTs",
      water: "Low",
      constraint: "New York City grid capacity and permitting; upstate has power but weak fibre density.",
      geology: "Manhattan schist. Rock anchors, deep cellars, steam and utility congestion, vibration limits.",
      method: "Urban vertical colocation; off-hours concrete, rooftop plant, heat-recovery mandates under Local Law 97."
    },
    {
      code: "NC", name: "North Carolina", region: "Southeast", col: 6, row: 4,
      facilities: 63, twh: 4.5, projects: 77, tier: 2,
      operators: ["Apple", "Google", "Meta", "AWS", "Microsoft"],
      flagships: ["Apple Maiden", "Google Lenoir", "Meta Forest City"],
      gcs: ["Turner", "Brasfield & Gorrie", "Holder Construction"],
      grid: "Southeast / Duke Energy Carolinas",
      incentives: "North Carolina data center exemption (sales/use and property)",
      water: "Moderate",
      constraint: "Duke's resource plan and local resistance to new gas; Catawba River water allocation.",
      geology: "Piedmont clay and granite. Rock excavation, drilled piers, stormwater controls on clay.",
      method: "Rural mega-sites in the data-center corridor; precast shells and on-site substations."
    },
    {
      code: "ND", name: "North Dakota", region: "Midwest", col: 3, row: 1,
      facilities: 21, twh: 0.3, projects: 11, tier: 4,
      operators: ["Applied Digital", "regional colos"],
      flagships: ["Applied Digital Ellendale"],
      gcs: ["JE Dunn", "local contractors"],
      grid: "MISO / Minnkota Power",
      incentives: "North Dakota data center exemption (sales/use)",
      water: "Low",
      constraint: "Long transmission distances and a very small construction labour pool.",
      geology: "Glacial till. Frost-depth foundations, insulated slabs, minimal rock.",
      method: "Behind-the-meter wind and gas; prefabricated power blocks shipped to site."
    },
    {
      code: "OH", name: "Ohio", region: "Midwest", col: 7, row: 2,
      facilities: 113, twh: 7.5, projects: 278, tier: 1,
      operators: ["Meta", "Google", "AWS", "Microsoft", "QTS", "Vantage"],
      flagships: ["Meta Prometheus 1 GW", "AWS Galaxy 1.5 GW", "Stargate Lordstown 1.5 GW", "PORTS 10 GW", "PORTS-Pike 8 GW"],
      gcs: ["Turner", "DPR Construction", "Holder Construction", "Whiting-Turner", "Gilbane"],
      grid: "PJM / AEP Ohio",
      incentives: "Ohio data center sales-tax exemption",
      water: "Low",
      constraint: "PJM capacity prices and AEP's load-growth approvals; the PORTS sites depend on new generation.",
      geology: "Glacial till over shale. Drilled piers, frost-depth footings, mine subsidence checks in the southeast.",
      method: "Coal-plant and greenfield conversion at gigawatt scale; on-site generation, 765 kV backbone, 4,000+ peak trades."
    },
    {
      code: "OK", name: "Oklahoma", region: "South", col: 3, row: 5,
      facilities: 34, twh: 0.6, projects: 85, tier: 2,
      operators: ["Google", "IREN", "Cloverleaf"],
      flagships: ["Google Pryor", "IREN 1.6 GW (two sites)", "Cloverleaf 1.5 GW"],
      gcs: ["Turner", "Manhattan Construction"],
      grid: "SPP / Public Service Company of Oklahoma",
      incentives: "Oklahoma data center exemption (sales/use and property)",
      water: "Moderate",
      constraint: "SPP interconnection queue and limited water in the west.",
      geology: "Red clay and sandstone. Rock excavation, drilled piers, expansive-clay mitigation.",
      method: "Greenfield build with wind and gas behind the meter; prefabricated halls for speed."
    },
    {
      code: "OR", name: "Oregon", region: "West", col: 0, row: 2,
      facilities: 83, twh: 6.5, projects: 142, tier: 1,
      operators: ["AWS", "Google", "Meta", "Microsoft", "QTS"],
      flagships: ["AWS Boardman", "Google The Dalles", "Meta Prineville"],
      gcs: ["DPR Construction", "Hoffman Construction", "Swinerton"],
      grid: "WECC / BPA / PGE / PacifiCorp",
      incentives: "Enterprise-zone property-tax abatements (typically 15 years)",
      water: "Moderate",
      constraint: "BPA transmission and the Columbia basin's water and fish constraints; Umatilla County saturation.",
      geology: "Columbia River basalt. Rock excavation, seismic detailing for Cascadia, frost-depth footings.",
      method: "High-desert greenfield sites; evaporative cooling, BPA direct service, 500 kV upgrades."
    },
    {
      code: "PA", name: "Pennsylvania", region: "Northeast", col: 8, row: 2,
      facilities: 60, twh: 2.5, projects: 299, tier: 1,
      operators: ["AWS", "Google", "Microsoft", "CyrusOne", "Aligned"],
      flagships: ["AWS Berwick", "Homer City 4.5 GW", "Zediker 1.5 GW", "Wildcat Ridge 1.6 GW"],
      gcs: ["Whiting-Turner", "Turner", "Gilbane", "Hensel Phelps"],
      grid: "PJM",
      incentives: "Pennsylvania data center sales-tax exemption",
      water: "Low",
      constraint: "PJM capacity and the politics of reusing coal sites; mine subsidence limits some parcels.",
      geology: "Appalachian sandstone and shale. Rock excavation, mine-subsidence grouting, acid-drainage controls.",
      method: "Coal-plant redevelopment with retained interconnection — the single biggest schedule advantage in the state."
    },
    {
      code: "RI", name: "Rhode Island", region: "Northeast", col: 9, row: 4,
      facilities: 8, twh: 0.2, projects: 0, tier: 4,
      operators: ["regional colos"],
      flagships: ["No AI-scale campus"],
      gcs: ["local contractors"],
      grid: "ISO-NE / Rhode Island Energy",
      incentives: "No data-center-specific abatement",
      water: "Low",
      constraint: "Almost no industrial land and a constrained ISO-NE capacity position.",
      geology: "Glacial till and bedrock. Rock excavation, high water table near the bay.",
      method: "Small urban colocation; envelope and acoustic work dominate."
    },
    {
      code: "SC", name: "South Carolina", region: "Southeast", col: 7, row: 4,
      facilities: 22, twh: 0.6, projects: 45, tier: 2,
      operators: ["Google", "Meta", "AWS"],
      flagships: ["Google Moncks Corner"],
      gcs: ["Brasfield & Gorrie", "Turner", "Holder Construction"],
      grid: "Southeast / Dominion Energy South Carolina / Santee Cooper",
      incentives: "South Carolina data center exemption (sales/use and property)",
      water: "Moderate",
      constraint: "Generation adequacy and coastal hurricane/flood exposure.",
      geology: "Coastal plain sands and marl. Driven piles, high water table, flood hardening.",
      method: "Greenfield coastal sites on elevated pads; precast shells and dedicated substations."
    },
    {
      code: "SD", name: "South Dakota", region: "Midwest", col: 3, row: 2,
      facilities: 10, twh: 0.1, projects: 4, tier: 4,
      operators: ["regional colos"],
      flagships: ["No AI-scale campus"],
      gcs: ["local contractors"],
      grid: "SPP / Xcel Energy",
      incentives: "South Dakota data center exemption (sales/use)",
      water: "Low",
      constraint: "Transmission capacity and a small labour pool.",
      geology: "Glacial till. Frost-depth foundations, insulated slabs.",
      method: "Small greenfield halls; wind-backed power contracts."
    },
    {
      code: "TN", name: "Tennessee", region: "Southeast", col: 5, row: 4,
      facilities: 60, twh: 1.8, projects: 31, tier: 1,
      operators: ["xAI", "Google", "Meta", "AWS"],
      flagships: ["xAI Colossus II Memphis — 1,836 MW operating (2,844 MW full build)"],
      gcs: ["Turner", "DPR Construction", "Brasfield & Gorrie"],
      grid: "TVA / MLGW",
      incentives: "TVA large-load tariff; state and local PILOTs",
      water: "Moderate",
      constraint: "TVA allocation and Memphis grid reliability; the New Madrid seismic zone governs detailing.",
      geology: "Loess bluffs over alluvium, New Madrid seismic zone. Deep piles, liquefaction mitigation, seismic bracing.",
      method: "Retrofitted and expanded industrial shell plus new halls; gas turbines and rented generation to bridge grid delays."
    },
    {
      code: "TX", name: "Texas", region: "South", col: 3, row: 6,
      facilities: 419, twh: 17, projects: 781, tier: 1,
      operators: ["Meta", "Google", "AWS", "Microsoft", "Oracle", "QTS", "Vantage", "CyrusOne", "CoreWeave"],
      flagships: ["Stargate Abilene 1,200 MW", "Frontier 1,400 MW", "Nexus Hubbard 6,400 MW", "PowerHouse Caldwell 4 GW", "Data City Laredo 5 GW"],
      gcs: ["DPR Construction", "Turner", "Hensel Phelps", "Rogers-O'Brien", "Austin Commercial"],
      grid: "ERCOT (islanded)",
      incentives: "Chapter 313 expired; local abatements, JETI grants and school-district value limitation",
      water: "Moderate",
      constraint: "ERCOT's interconnection queue and the political cost of new gas; water varies sharply by region.",
      geology: "Blackland prairie clay and limestone. Drilled piers, expansive-clay mitigation, rock in the Hill Country.",
      method: "Fastest build cycle in the country: design-build, tilt-up, self-generation, energise in 12–18 months."
    },
    {
      code: "UT", name: "Utah", region: "West", col: 1, row: 3,
      facilities: 52, twh: 2.6, projects: 141, tier: 1,
      operators: ["Meta", "Google", "Microsoft", "QTS", "Novva"],
      flagships: ["Meta Eagle Mountain", "Creekstone Delta 10 GW", "Stratos Lucin 9 GW", "Joule Holden 4 GW"],
      gcs: ["Hensel Phelps", "Jacobsen", "Okland Construction"],
      grid: "WECC / PacifiCorp (Rocky Mountain Power)",
      incentives: "Utah data center exemption (sales/use and property)",
      water: "High",
      constraint: "PacifiCorp generation and Great Salt Lake water politics; the 10 GW projects need new transmission.",
      geology: "Lakebed clay and alluvium. Deep piles, liquefaction mitigation, seismic detailing, closed-loop cooling.",
      method: "Gigawatt-scale greenfield pads with dedicated generation and 500 kV; waterless cooling by design."
    },
    {
      code: "VT", name: "Vermont", region: "Northeast", col: 9, row: 1,
      facilities: 8, twh: 0.1, projects: 0, tier: 4,
      operators: ["regional colos"],
      flagships: ["No AI-scale campus"],
      gcs: ["local contractors"],
      grid: "ISO-NE / Green Mountain Power",
      incentives: "No data-center-specific abatement",
      water: "Low",
      constraint: "Act 250 land-use review and a very small grid.",
      geology: "Bedrock and glacial till. Rock excavation, frost-depth foundations.",
      method: "Small high-efficiency halls; hydro-backed power is the selling point."
    },
    {
      code: "VA", name: "Virginia", region: "Southeast", col: 7, row: 3,
      facilities: 490, twh: 24, projects: 846, tier: 1,
      operators: ["AWS", "Microsoft", "Google", "Meta", "QTS", "Digital Realty", "CloudHQ", "Tract"],
      flagships: ["AWS North Creek 3 GW + 2.7 GW", "Wilderness Crossing 1.5 GW", "Tract Hanover 2.4 GW", "Digital Dulles 1,723 MW", "QTS Richmond 2,054 MW"],
      gcs: ["DPR Construction", "Holder Construction", "Whiting-Turner", "Turner", "HITT Contracting"],
      grid: "PJM / Dominion Energy Virginia",
      incentives: "Virginia data center sales-and-use tax exemption",
      water: "Moderate",
      constraint: "Dominion's interconnection queue and PJM capacity; Loudoun County land and local approval fatigue.",
      geology: "Piedmont clay west, coastal-plain sediments east. Rock excavation in the piedmont, piles and high water table east.",
      method: "The world's densest data-center corridor: 2–3 storey shells, dedicated 230/500 kV substations, 12-month hall repeats."
    },
    {
      code: "WA", name: "Washington", region: "West", col: 0, row: 1,
      facilities: 64, twh: 4.2, projects: 54, tier: 2,
      operators: ["Microsoft", "Google", "AWS", "Meta"],
      flagships: ["Microsoft Quincy", "Google (reported)"],
      gcs: ["DPR Construction", "Hoffman Construction", "Sellen"],
      grid: "WECC / BPA",
      incentives: "Rural county tax abatements; no statewide data-center exemption",
      water: "Moderate",
      constraint: "BPA transmission and hydro-limited supply; Grant County saturation.",
      geology: "Columbia basalt. Rock excavation, seismic detailing for Cascadia, frost-depth footings.",
      method: "Hydro-powered greenfield build; evaporative cooling and direct BPA service."
    },
    {
      code: "WV", name: "West Virginia", region: "Southeast", col: 6, row: 3,
      facilities: 19, twh: 0.1, projects: 32, tier: 3,
      operators: ["Ridgeline", "Monarch", "regional colos"],
      flagships: ["Ridgeline 2 GW (planned)", "Monarch 2 GW (planned)"],
      gcs: ["Turner", "local contractors"],
      grid: "PJM / AEP",
      incentives: "West Virginia data center exemption (sales/use and property)",
      water: "Low",
      constraint: "Mine subsidence, steep terrain and PJM capacity; projects depend on new gas.",
      geology: "Appalachian plateau. Mine-subsidence grouting, rock excavation, slope stabilisation.",
      method: "Brownfield coal-site conversion with retained substations; precast shells on reinforced pads."
    },
    {
      code: "WI", name: "Wisconsin", region: "Midwest", col: 5, row: 1,
      facilities: 32, twh: 0.9, projects: 30, tier: 2,
      operators: ["Microsoft", "Meta"],
      flagships: ["Microsoft Mount Pleasant (Fairwater) 2,401 MW", "Stargate Wisconsin 1 GW"],
      gcs: ["Turner", "Mortenson", "Gilbane"],
      grid: "MISO / We Energies",
      incentives: "Wisconsin data center exemption (sales/use and property)",
      water: "Low",
      constraint: "We Energies generation build-out and MISO queue; Lake Michigan water is available but permitting is slow.",
      geology: "Glacial till over dolomite. Caissons to rock, frost-depth footings, dewatering.",
      method: "Foxconn-site reuse: existing pad, substation and water rights compress schedule dramatically."
    },
    {
      code: "WY", name: "Wyoming", region: "West", col: 2, row: 2,
      facilities: 21, twh: 0.5, projects: 35, tier: 2,
      operators: ["Google", "Meta", "regional colos"],
      flagships: ["Google Tembo 2.7 GW"],
      gcs: ["Hensel Phelps", "local contractors"],
      grid: "WECC / Rocky Mountain Power",
      incentives: "Wyoming data center exemption (sales/use and property)",
      water: "Low",
      constraint: "Transmission west of the Rockies and a very small labour pool; wind curtailment is the opportunity.",
      geology: "High-plains claystone and sandstone. Drilled piers, expansive-clay mitigation, frost-depth footings.",
      method: "Remote mega-site with dedicated generation and 500 kV; extreme wind and cold govern envelope design."
    }
  ]
};
