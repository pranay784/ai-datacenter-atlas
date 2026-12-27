/* =========================================================================
   AI DATA CENTER ATLAS — application
   ========================================================================= */
(function () {
  "use strict";

  const D = window.DC;
  const C = D.campuses;
  const S = window.STATES;
  const SL = S.list;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const STATUS = {
    "Operational": { cls: "op", color: "#34d399" },
    "Expanding": { cls: "ex", color: "#22d3ee" },
    "Under construction": { cls: "uc", color: "#fbbf24" },
    "Planned": { cls: "pl", color: "#64748b" }
  };

  const fmt = {
    n: (v) => new Intl.NumberFormat("en-US").format(Math.round(v)),
    gw: (mw) => (mw >= 1000 ? (mw / 1000).toFixed(mw % 1000 === 0 ? 0 : 1) + " GW" : mw + " MW"),
    mw: (mw) => fmt.n(mw) + " MW",
    bn: (b) => "$" + (b >= 10 ? Math.round(b) : b.toFixed(1)).toString().replace(/\.0$/, "") + "B",
    pct: (v) => Math.round(v) + "%"
  };

  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const state = {
    view: "overview",
    q: "",
    region: "All",
    status: "",
    workload: "",
    sortKey: "mw",
    sortDir: -1,
    ssort: "mw",
    sdir: -1,
    sq: "",
    stier: "",
    mapMode: "geo",
    siteLayer: "us",
    siteSel: null,
    open: null
  };

  /* ---------------------------------------------------------------- totals */
  const totals = (() => {
    const mw = C.reduce((a, c) => a + c.mw, 0);
    const inv = C.reduce((a, c) => a + c.inv, 0);
    const peak = C.reduce((a, c) => a + c.peak, 0);
    const gpu = C.reduce((a, c) => a + (c.gpuNum || 0), 0);
    const countries = new Set(C.map((c) => c.country)).size;
    const phases = C.reduce((a, c) => a + c.phases, 0) / C.length;
    const regions = {};
    C.forEach((c) => { regions[c.region] = (regions[c.region] || 0) + c.mw; });
    return { mw, inv, peak, gpu, countries, phases, regions };
  })();

  /* ---------------------------------------------------------------- icons */
  const ICON = {
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1"/><path d="M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M8 7h9v9"/></svg>'
  };

  /* ================================================================
     NAVIGATION
     ================================================================ */
  const VIEWS = {
    overview: {
      eyebrow: "The build-out, decoded",
      title: "Who actually builds an AI data center",
      sub: "The land, the concrete, the walls, the switchgear and the GPUs — mapped across the world's defining AI campuses."
    },
    campuses: {
      eyebrow: "33 campuses · 20+ GW",
      title: "Campus register",
      sub: "Every tracked project with its operator, capacity, contractor, peak crew and workload. Click a row for the full build anatomy."
    },
    states: {
      eyebrow: "50 states + DC · full coverage",
      title: "The build-out, state by state",
      sub: "Operating estate, pipeline and the local construction reality — grid, geology, incentives and the contractors who show up."
    },
    sites: {
      eyebrow: "Pins, not polygons",
      title: "Where the sites actually are",
      sub: "Tracked US campuses and the ten named New Jersey projects, plotted at site or municipality coordinates — with the precision of every location stated."
    },
    nj: {
      eyebrow: "State dossier · New Jersey",
      title: "New Jersey: the retrofit republic",
      sub: "128 tracked facilities, a 1.3 GW disclosed estate and a 350 MW build-to-suit — the land chain, the builders, the power and the politics behind each phase."
    },
    anatomy: {
      eyebrow: "From dirt to first token",
      title: "How a gigawatt campus gets built",
      sub: "Ten overlapping phases, 60–120 trade packages, and a workforce that peaks near 4,000 people before it disappears."
    },
    supply: {
      eyebrow: "Follow the money",
      title: "The 12-layer supply chain",
      sub: "Who owns the land, who pours the slab, who terminates the fibre, and who actually installs the GPUs."
    },
    method: {
      eyebrow: "Read with care",
      title: "Method, confidence & sources",
      sub: "What is disclosed, what is inferred, and how the headline numbers were computed."
    }
  };

  function setView(view, push) {
    if (!VIEWS[view]) view = "overview";
    state.view = view;
    $$(".nav button").forEach((b) => b.classList.toggle("active", b.dataset.view === view));
    $$(".section").forEach((s) => s.classList.toggle("active", s.id === "view-" + view));
    const v = VIEWS[view];
    $("#eyebrow").textContent = v.eyebrow;
    $("#pageTitle").textContent = v.title;
    $("#pageSub").textContent = v.sub;
    if (push !== false) history.replaceState(null, "", "#" + view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $$(".nav button").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, select, textarea")) return;
    if (e.key === "Escape") closeDrawer();
    const map = { 1: "overview", 2: "campuses", 3: "states", 4: "sites", 5: "nj", 6: "anatomy", 7: "supply", 8: "method" };
    if (map[e.key]) setView(map[e.key]);
  });

  /* ================================================================
     OVERVIEW
     ================================================================ */
  function renderKpis() {
    const cards = [
      { label: "Campuses tracked", value: C.length, suffix: "", foot: "curated, not exhaustive" },
      { label: "Capacity tracked", value: (totals.mw / 1000).toFixed(1), suffix: "GW", foot: "announced build-out" },
      { label: "Announced capex", value: "$" + Math.round(totals.inv), suffix: "B", foot: "mixed cost definitions" },
      { label: "Peak construction crew", value: fmt.n(totals.peak / 1000) + "k", suffix: "", foot: "sum of campus peaks" },
      { label: "Documented accelerators", value: (totals.gpu / 1e6).toFixed(2), suffix: "M", foot: "partial — many fleets undisclosed" },
      { label: "Average build phases", value: totals.phases.toFixed(1), suffix: "", foot: "per campus, full build-out" }
    ];
    $("#kpiGrid").innerHTML = cards.map((k) => `
      <div class="card kpi">
        <div class="kpi-label">${esc(k.label)}</div>
        <div class="kpi-value">${esc(k.value)}<small>${esc(k.suffix)}</small></div>
        <div class="kpi-foot">${esc(k.foot)}</div>
      </div>`).join("");
  }

  function renderOpBars() {
    const by = {};
    C.forEach((c) => {
      const key = c.operator.split(" (")[0];
      by[key] = by[key] || { mw: 0, n: 0 };
      by[key].mw += c.mw;
      by[key].n++;
    });
    const rows = Object.entries(by).sort((a, b) => b[1].mw - a[1].mw).slice(0, 11);
    const max = rows[0][1].mw;
    $("#opBars").innerHTML = rows.map(([name, v], i) => `
      <div class="bar-row" title="${esc(name)}: ${fmt.n(v.mw)} MW across ${v.n} campus${v.n > 1 ? "es" : ""}">
        <div class="bar-name"><b>${esc(name)}</b></div>
        <div class="bar-track"><div class="bar-fill ${i % 3 === 1 ? "alt" : ""}" style="width:${(v.mw / max) * 100}%"></div></div>
        <div class="bar-val">${(v.mw / 1000).toFixed(1)} GW</div>
      </div>`).join("");
  }

  function donut(segments, total, centerLabel, centerValue, size) {
    size = size || 168;
    const r = 58, c = 2 * Math.PI * r, cx = size / 2, cy = size / 2;
    let offset = 0;
    const rings = segments.map((s) => {
      const len = (s.value / total) * c;
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="15"
        stroke-dasharray="${Math.max(0, len - 2)} ${c - Math.max(0, len - 2)}"
        stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="butt"></circle>`;
      offset += len;
      return el;
    }).join("");
    return `<svg class="donut" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(centerLabel)}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(148,163,184,.09)" stroke-width="15"></circle>
      ${rings}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#e9f0fa" font-size="22" font-weight="600" letter-spacing="-1">${esc(centerValue)}</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" fill="#5f7189" font-size="9" letter-spacing="1.2">${esc(centerLabel)}</text>
    </svg>`;
  }

  function renderStatus() {
    const order = ["Operational", "Expanding", "Under construction", "Planned"];
    const segs = order.map((k) => ({
      label: k,
      value: C.filter((c) => c.status === k).reduce((a, c) => a + c.mw, 0),
      color: STATUS[k].color
    }));
    const total = segs.reduce((a, s) => a + s.value, 0);
    const legend = segs.map((s) => `
      <div class="legend-row"><span class="legend-dot" style="background:${s.color}"></span>${esc(s.label)}
        <b>${(s.value / 1000).toFixed(1)} GW</b></div>`).join("");
    $("#statusDonut").innerHTML = donut(segs, total, "TOTAL", (total / 1000).toFixed(1) + " GW") +
      `<div class="legend">${legend}
        <div class="legend-row" style="border-top:1px solid var(--line);padding-top:8px;margin-top:2px">
          <span class="legend-dot" style="background:rgba(148,163,184,.3)"></span>Campuses<b>${C.length}</b></div>
      </div>`;
  }

  function renderTimeline() {
    const rows = C.filter((c) => c.online >= 2024 && c.online <= 2028).sort((a, b) => a.online - b.online || b.mw - a.mw);
    const y0 = 2024, y1 = 2028, span = y1 - y0;
    const head = `<div class="gantt-head"><span>Project</span><span class="gantt-axis">
      ${[2024, 2025, 2026, 2027, 2028].map((y) => `<span>${y}</span>`).join("")}
    </span></div>`;
    const body = rows.map((c) => {
      const s = Math.max(c.start, y0);
      const left = ((s - y0) / span) * 100;
      const width = Math.max(((c.online - s) / span) * 100, 1.2);
      const col = STATUS[c.status].color;
      return `<div class="gantt-row" title="${esc(c.name)} — ${c.start} → ${c.online} (${c.months} months, ${fmt.n(c.mw)} MW)">
        <div class="gantt-name"><b>${esc(c.name)}</b> · ${esc(c.operator.split(" (")[0])}</div>
        <div class="gantt-track"><div class="gantt-bar" style="left:${left}%;width:${width}%;background:${col}"></div>
          <div class="gantt-now" style="left:71%"></div></div>
      </div>`;
    }).join("");
    $("#timeline").innerHTML = `<div class="gantt">${head}${body}</div>
      <div class="gantt-legend">
        <span><i style="background:${STATUS["Operational"].color}"></i>Operational</span>
        <span><i style="background:${STATUS["Expanding"].color}"></i>Expanding</span>
        <span><i style="background:${STATUS["Under construction"].color}"></i>Under construction</span>
        <span><i style="background:${STATUS["Planned"].color}"></i>Planned</span>
        <span style="margin-left:auto;color:#22d3ee">│ today (Nov 2026)</span>
      </div>`;
  }

  function renderWorkloadBars() {
    const tags = ["AI training", "AI inference", "Cloud", "Colocation"];
    const rows = tags.map((t) => ({ t, n: C.filter((c) => c.workload.includes(t)).length }));
    const max = Math.max.apply(null, rows.map((r) => r.n));
    $("#workloadBars").innerHTML = rows.map((r) => `
      <div class="bar-row">
        <div class="bar-name"><b>${esc(r.t)}</b></div>
        <div class="bar-track"><div class="bar-fill violet" style="width:${(r.n / max) * 100}%"></div></div>
        <div class="bar-val">${r.n} sites</div>
      </div>`).join("");
  }

  function renderRegionBars() {
    const rows = Object.entries(totals.regions).sort((a, b) => b[1] - a[1]);
    const max = rows[0][1];
    $("#regionBars").innerHTML = rows.map(([name, mw], i) => `
      <div class="bar-row">
        <div class="bar-name"><b>${esc(name)}</b></div>
        <div class="bar-track"><div class="bar-fill ${i % 2 ? "alt" : ""}" style="width:${(mw / max) * 100}%"></div></div>
        <div class="bar-val">${(mw / 1000).toFixed(1)} GW</div>
      </div>`).join("");
  }

  function renderScatter() {
    const W = 640, H = 330, L = 52, R = 18, T = 18, B = 38;
    const maxMW = 5000, maxPeak = 5000;
    const x = (mw) => L + Math.sqrt(mw / maxMW) * (W - L - R);
    const y = (p) => H - B - (Math.min(p, maxPeak) / maxPeak) * (H - T - B);
    const gridY = [0, 1000, 2000, 3000, 4000, 5000].map((v) =>
      `<line x1="${L}" y1="${y(v)}" x2="${W - R}" y2="${y(v)}" stroke="rgba(148,163,184,.10)" stroke-dasharray="2 4"/>
       <text x="${L - 8}" y="${y(v) + 3}" text-anchor="end" fill="#5f7189" font-size="9">${v / 1000}k</text>`).join("");
    const gridX = [0, 1000, 2500, 5000].map((v) =>
      `<text x="${x(v)}" y="${H - B + 16}" text-anchor="middle" fill="#5f7189" font-size="9">${v >= 1000 ? v / 1000 + " GW" : v + " MW"}</text>`).join("");
    const pts = C.map((c) => {
      const r = 4 + Math.sqrt(c.inv) * 2.1;
      const col = STATUS[c.status].color;
      return { c, cx: x(c.mw), cy: y(c.peak), r, col };
    }).sort((a, b) => b.r - a.r);
    const dots = pts.map((p) => `
      <circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="${p.r.toFixed(1)}" fill="${p.col}" fill-opacity=".22"
        stroke="${p.col}" stroke-width="1.2"><title>${esc(p.c.name)} — ${fmt.n(p.c.mw)} MW, peak ${fmt.n(p.c.peak)} workers, ${fmt.bn(p.c.inv)}</title></circle>
      <circle cx="${p.cx.toFixed(1)}" cy="${p.cy.toFixed(1)}" r="1.8" fill="${p.col}"></circle>`).join("");
    const labels = pts.filter((p) => p.c.mw >= 1000).slice(0, 9).map((p) =>
      `<text x="${(p.cx + p.r + 5).toFixed(1)}" y="${(p.cy + 3).toFixed(1)}" fill="#93a4b8" font-size="9">${esc(p.c.name.split(" ")[0])}</text>`).join("");
    $("#scatter").innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block" role="img" aria-label="Capacity versus peak construction workforce">
      ${gridY}${gridX}
      <line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="rgba(148,163,184,.2)"></line>
      <line x1="${L}" y1="${T}" x2="${L}" y2="${H - B}" stroke="rgba(148,163,184,.2)"></line>
      ${dots}${labels}
      <text x="${(W - R) / 2}" y="${H - 4}" text-anchor="middle" fill="#5f7189" font-size="9.5">Announced capacity (square-root scale)</text>
      <text x="12" y="${(H - B + T) / 2}" transform="rotate(-90 12 ${(H - B + T) / 2})" text-anchor="middle" fill="#5f7189" font-size="9.5">Peak on-site crew</text>
    </svg>`;
  }

  function renderPhaseStrip() {
    $("#phaseStrip").innerHTML = `<div style="display:grid;grid-template-columns:repeat(10,minmax(128px,1fr));gap:8px;overflow-x:auto;padding-bottom:4px">
      ${D.phases.map((p) => `
        <div style="border:1px solid var(--line);border-radius:10px;padding:10px 10px 9px;background:rgba(148,163,184,.03);border-top:2px solid ${p.color}">
          <div style="font-family:var(--mono);font-size:9px;color:${p.color};letter-spacing:.08em">PHASE ${p.n}</div>
          <div style="font-size:11.5px;font-weight:500;margin:4px 0 2px;line-height:1.3">${esc(p.name)}</div>
          <div style="font-size:9.5px;color:var(--dim)">${esc(p.months)} mo · ${esc(p.crew)} crew</div>
        </div>`).join("")}
    </div>`;
  }

  /* ================================================================
     CAMPUS REGISTER
     ================================================================ */
  function regionChips() {
    const regions = ["All"].concat(Array.from(new Set(C.map((c) => c.region))));
    $("#regionChips").innerHTML = regions.map((r) =>
      `<button class="chip ${state.region === r ? "active" : ""}" data-region="${esc(r)}">${esc(r)}</button>`).join("");
    $$("#regionChips .chip").forEach((b) => b.addEventListener("click", () => {
      state.region = b.dataset.region;
      regionChips();
      renderTable();
    }));
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    let rows = C.filter((c) => {
      if (state.region !== "All" && c.region !== state.region) return false;
      if (state.status && c.status !== state.status) return false;
      if (state.workload && !c.workload.includes(state.workload)) return false;
      if (!q) return true;
      const hay = [c.name, c.operator, c.customers, c.city, c.state, c.country, c.region,
        c.status, c.chips, c.gc, c.notes, c.land, c.mep, c.compute, c.workload.join(" ")].join(" ").toLowerCase();
      return hay.includes(q);
    });
    const k = state.sortKey, dir = state.sortDir;
    rows.sort((a, b) => {
      let av = a[k], bv = b[k];
      if (k === "status") { av = Object.keys(STATUS).indexOf(a.status); bv = Object.keys(STATUS).indexOf(b.status); }
      if (typeof av === "string") return av.localeCompare(bv) * dir;
      return (av - bv) * dir;
    });
    return rows;
  }

  function renderTable() {
    const rows = filtered();
    const tbody = $("#campusBody");
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="10"><div class="empty">No campuses match those filters.</div></td></tr>`;
    } else {
      tbody.innerHTML = rows.map((c) => {
        const st = STATUS[c.status];
        return `<tr data-id="${esc(c.id)}" tabindex="0">
          <td><div class="cell-name"><b>${esc(c.name)}</b><span>${esc(c.city)}, ${esc(c.state)}</span></div></td>
          <td><div class="cell-name"><b>${esc(c.operator)}</b><span>${esc(c.customers.split(",")[0])}</span></div></td>
          <td><span class="mono">${esc(c.country)}</span></td>
          <td><div class="num"><strong>${fmt.n(c.mw)}</strong> MW</div><div class="mono">${(c.mw / 1000).toFixed(1)} GW</div></td>
          <td><span class="num"><strong>${fmt.bn(c.inv)}</strong></span></td>
          <td><span class="status ${st.cls}"><i></i>${esc(c.status)}</span></td>
          <td><span class="num">${esc(String(c.online))}</span></td>
          <td><div class="mono" style="max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(c.gc)}">${esc(c.gc)}</div></td>
          <td><span class="num">${fmt.n(c.peak)}</span></td>
          <td><div class="taglist">${c.workload.map((w) => `<span class="tag">${esc(w)}</span>`).join("")}</div></td>
        </tr>`;
      }).join("");
    }
    const mw = rows.reduce((a, c) => a + c.mw, 0);
    $("#tableMeta").innerHTML = `<b>${rows.length}</b> of ${C.length} campuses · <b>${(mw / 1000).toFixed(1)} GW</b>`;
    $$("#campusBody tr[data-id]").forEach((tr) => {
      tr.addEventListener("click", () => openDrawer(tr.dataset.id));
      tr.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDrawer(tr.dataset.id); } });
    });
    $$("thead th[data-sort]").forEach((th) => {
      th.classList.toggle("sorted", th.dataset.sort === state.sortKey);
      const arrow = $(".arrow", th);
      if (arrow) arrow.textContent = th.dataset.sort === state.sortKey ? (state.sortDir === 1 ? "▲" : "▼") : "▲";
    });
  }

  $$("thead th[data-sort]").forEach((th) => th.addEventListener("click", () => {
    const k = th.dataset.sort;
    if (state.sortKey === k) state.sortDir *= -1;
    else { state.sortKey = k; state.sortDir = (k === "name" || k === "operator" || k === "region") ? 1 : -1; }
    renderTable();
  }));

  $("#q").addEventListener("input", (e) => { state.q = e.target.value; renderTable(); });
  $("#statusSel").addEventListener("change", (e) => { state.status = e.target.value; renderTable(); });
  $("#workloadSel").addEventListener("change", (e) => { state.workload = e.target.value; renderTable(); });

  /* ================================================================
     DRAWER
     ================================================================ */
  function conf(text) {
    if (/\(portfolio|not consolidated|units not|not publicly confirmed|not disclosed\.?$/i.test(text)) return "r";
    return "m";
  }

  function confDot(kind, title) {
    const cls = kind === "v" ? "v" : kind === "r" ? "r" : "m";
    const label = kind === "v" ? "Verified" : kind === "r" ? "Reported" : "Modelled";
    return `<span class="dot ${cls}" title="${label}: ${esc(title)}"></span>`;
  }

  function openDrawer(id) {
    const c = C.find((x) => x.id === id);
    if (!c) return;
    state.open = id;
    const st = STATUS[c.status];
    const layers = [
      ["Land sourcing", c.land],
      ["Foundation", c.foundation],
      ["Walls & structure", c.walls],
      ["MEP / trades", c.mep],
      ["Power", c.power],
      ["Cooling", c.cooling],
      ["GPU & compute", c.compute]
    ];
    const keys = ["land", "foundation", "walls", "mep", "power", "cooling", "compute"];
    const anatomy = layers.map(([label, text], i) => {
      const k = keys[i];
      const kind = c.verified.indexOf(k) > -1 ? "v" : conf(text);
      return `<div class="ana-row">
        <div class="ana-key">${confDot(kind, label)}${esc(label)}</div>
        <div class="ana-val">${esc(text)}</div>
      </div>`;
    }).join("");

    const n = c.phases;
    const phaseNames = n <= 4
      ? ["Pilot halls & first energisation", "Scale-out", "Full build-out", "Final expansion"].slice(0, n)
      : Array.from({ length: n }, (_, i) => i === 0 ? "First halls & energisation" : i === n - 1 ? "Final build-out" : "Expansion " + i);
    const phaseChips = phaseNames.map((p, i) =>
      `<span class="phase-chip"><b>P${i + 1}</b>${esc(p)}</span>`).join("");

    const srcs = c.sources.map((s) =>
      `<a href="${esc(s.url)}" target="_blank" rel="noopener">${ICON.link}${esc(s.label)}</a>`).join("");

    $("#drawerInner").innerHTML = `
      <div class="drawer-top">
        <div>
          <div class="eyebrow" style="margin-bottom:4px">${esc(c.operator)}</div>
          <h2>${esc(c.name)}</h2>
          <div class="drawer-loc">${esc(c.city)}, ${esc(c.state)} · ${esc(c.country)} · <span class="status ${st.cls}" style="display:inline-flex"><i></i>${esc(c.status)}</span></div>
        </div>
        <button class="close" id="closeDrawer" aria-label="Close">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>

      <div class="drawer-stats">
        <div class="dstat"><span>Capacity</span><b>${fmt.gw(c.mw)}</b><small>${fmt.n(c.mw)} MW announced</small></div>
        <div class="dstat"><span>Capex</span><b>${fmt.bn(c.inv)}</b><small>as announced</small></div>
        <div class="dstat"><span>Peak crew</span><b>${fmt.n(c.peak)}</b><small>${fmt.n(c.total)} total over build</small></div>
        <div class="dstat"><span>Build phases</span><b>${c.phases}</b><small>${c.months} months modelled</small></div>
      </div>

      <div class="grid" style="grid-template-columns:repeat(2,1fr);gap:10px">
        <div class="dstat" style="border:1px solid var(--line);border-radius:10px"><span>What it serves</span><b style="font-size:12px;line-height:1.45;font-weight:500">${esc(c.customers)}</b></div>
        <div class="dstat" style="border:1px solid var(--line);border-radius:10px"><span>Accelerators</span><b style="font-size:12px;line-height:1.45;font-weight:500">${esc(c.chips)}<br><span style="color:var(--dim)">${esc(c.gpuCount)}</span></b></div>
        <div class="dstat" style="border:1px solid var(--line);border-radius:10px"><span>Site</span><b style="font-size:12px;line-height:1.45;font-weight:500">${fmt.n(c.acres)} acres · ${c.sqft}M sq ft · ${c.buildings} buildings</b></div>
        <div class="dstat" style="border:1px solid var(--line);border-radius:10px"><span>Timeline</span><b style="font-size:12px;line-height:1.45;font-weight:500">${c.start} → ${c.online} · ${c.months} months</b></div>
      </div>

      <div class="drawer-section">
        <h3>Origin &amp; legal record</h3>
        <div class="note" style="margin-bottom:8px"><b style="color:var(--cyan)">Origin (§1):</b> ${esc(c.origin || "Undisclosed in current research.")}</div>
        <div class="note" style="margin-bottom:8px"><b style="color:var(--cyan)">Anchor tenant / contract (§8):</b> ${esc(c.anchor || "Undisclosed in current research.")}</div>
        <div class="note" style="margin-bottom:8px"><b style="color:var(--cyan)">Legal (§5):</b> ${esc(c.legal || "No legal record in current research — undisclosed, not none.")}</div>
        <div class="note"><b style="color:var(--cyan)">Commissioning (§7):</b> ${esc(c.cx || "Undisclosed in current research.")}</div>
      </div>

      <div class="drawer-section">
        <h3>Construction lead</h3>
        <div class="note" style="border-left-color:#22d3ee">${esc(c.gc)}</div>
      </div>

      <div class="drawer-section">
        <h3>Build anatomy</h3>
        <div class="anatomy">${anatomy}</div>
        <div class="conf-legend">
          <span>${confDot("v", "")}Verified</span>
          <span>${confDot("r", "")}Reported</span>
          <span>${confDot("m", "")}Modelled / not disclosed</span>
        </div>
      </div>

      <div class="drawer-section">
        <h3>Phase plan</h3>
        <div class="phase-chips">${phaseChips}</div>
        <div style="font-size:10.5px;color:var(--dim);margin-top:8px">Phase boundaries are approximate. Owners publish total capacity more often than per-phase megawatts.</div>
      </div>

      <div class="drawer-section">
        <h3>Analyst note</h3>
        <div style="font-size:12px;color:#c9d5e4;line-height:1.65">${esc(c.notes)}</div>
      </div>

      <div class="drawer-section">
        <h3>Sources</h3>
        <div class="src-list">${srcs}</div>
      </div>`;
    $("#drawer").classList.add("open");
    $("#backdrop").classList.add("open");
    document.body.style.overflow = "hidden";
    $("#closeDrawer").addEventListener("click", closeDrawer);
  }

  function closeDrawer() {
    $("#drawer").classList.remove("open");
    $("#backdrop").classList.remove("open");
    document.body.style.overflow = "";
    state.open = null;
  }

  $("#backdrop").addEventListener("click", closeDrawer);

  /* ================================================================
     STATES
     ================================================================ */
  const TIER = {
    1: { label: "Tier 1", name: "Gigawatt market", color: "#22d3ee" },
    2: { label: "Tier 2", name: "Scaling", color: "#a3e635" },
    3: { label: "Tier 3", name: "Emerging", color: "#fbbf24" },
    4: { label: "Tier 4", name: "Nascent", color: "#64748b" }
  };

  /* Derived, not metered: 1 TWh/yr ÷ 8,760 h ÷ 0.65 utilisation ≈ 175.4 MW nameplate. */
  const estMw = (s) => Math.round((s.twh * 175.4) / 10) * 10;
  const stateMwTotal = SL.reduce((a, s) => a + estMw(s), 0);
  const stateFacTotal = SL.reduce((a, s) => a + s.facilities, 0);
  const stateProjTotal = SL.reduce((a, s) => a + s.projects, 0);
  const stateMaxMw = Math.max.apply(null, SL.map(estMw));

  function mapColor(mw) {
    const t = Math.sqrt(Math.max(mw, 0) / stateMaxMw);   // sqrt keeps small states visible
    return "rgba(34, 211, 238, " + (0.10 + t * 0.75).toFixed(3) + ")";
  }

  function tierBadge(t) {
    return `<span class="tier tier-${t}">${TIER[t].label}</span>`;
  }

  function waterCell(w) {
    const cls = w === "High" ? "water-high" : w === "Moderate" ? "water-moderate" : "water-low";
    return `<span class="water-dot ${cls}"><i></i>${esc(w)}</span>`;
  }

  function renderStateStats() {
    $("#stateStats").innerHTML = `
      <div><span>Jurisdictions</span><b>51</b><small>50 states + District of Columbia</small></div>
      <div><span>Tracked facilities</span><b>${fmt.n(stateFacTotal)}</b><small>Commercial data centers, Oct 2026</small></div>
      <div><span>Estimated IT load</span><b>${(stateMwTotal / 1000).toFixed(1)} GW</b><small>Derived from consumption — not metered</small></div>
      <div><span>Pipeline projects</span><b>${fmt.n(stateProjTotal)}</b><small>Building-level, operating + planned</small></div>`;
    $("#stateFormulaTag").textContent = S.formula.expression;
  }

  function stateVal(mw) {
    return mw >= 1000 ? (mw / 1000).toFixed(1) + " GW" : Math.round(mw) + " MW";
  }

  function bindMapTargets() {
    const readout = $("#mapReadout");
    const reset = () => { if (readout) readout.innerHTML = "Hover or focus a state — click to open its profile"; };
    $$("#stateMap [data-state]").forEach((el) => {
      const show = () => {
        if (!readout) return;
        readout.innerHTML = `<b>${esc(el.dataset.name)}</b><span>${stateVal(+el.dataset.mw)} est.</span><span>${fmt.n(+el.dataset.fac)} facilities</span><span>${fmt.n(+el.dataset.proj)} pipeline projects</span>`;
      };
      el.addEventListener("mouseenter", show);
      el.addEventListener("focus", show);
      el.addEventListener("mouseleave", reset);
      el.addEventListener("blur", reset);
      el.addEventListener("click", () => openStateDrawer(el.dataset.state));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStateDrawer(el.dataset.state); }
      });
    });
    reset();
  }

  function renderStateGrid() {
    const at = {};
    SL.forEach((s) => { at[s.col + "," + s.row] = s; });
    const cells = [];
    for (let r = 0; r <= 6; r++) {
      for (let c = 0; c <= 10; c++) {
        const s = at[c + "," + r];
        if (!s) { cells.push('<div class="state-tile empty-tile" aria-hidden="true"></div>'); continue; }
        const mw = estMw(s);
        const val = stateVal(mw);
        cells.push(`<button class="state-tile t${s.tier}" data-state="${s.code}" data-name="${esc(s.name)}"
          data-mw="${Math.round(mw)}" data-fac="${s.facilities}" data-proj="${s.projects}"
          style="--c:${mapColor(mw)}"
          aria-label="${esc(s.name)}: ${val} estimated load, tier ${s.tier}"
          title="${esc(s.name)} · ${val} est. · ${fmt.n(s.facilities)} facilities · ${fmt.n(s.projects)} pipeline projects">
          <b>${s.code}</b><span>${val}</span>
        </button>`);
      }
    }
    $("#stateMap").innerHTML = cells.join("");
  }

  function renderStateGeo() {
    const M = window.US_MAP;
    if (!M) { renderStateGrid(); return; }
    const by = {};
    SL.forEach((s) => { by[s.code] = s; });

    const paths = M.states.map((g) => {
      const s = by[g.code];
      if (!s) return "";
      const mw = estMw(s);
      const val = stateVal(mw);
      return `<path class="us-state t${s.tier}" data-state="${g.code}" d="${g.d}" fill="${mapColor(mw)}"
        tabindex="0" role="button" data-name="${esc(s.name)}" data-mw="${Math.round(mw)}"
        data-fac="${s.facilities}" data-proj="${s.projects}"
        aria-label="${esc(s.name)}: ${val} estimated load, tier ${s.tier}">
        <title>${esc(s.name)} — ${val} est. — ${fmt.n(s.facilities)} facilities — ${fmt.n(s.projects)} pipeline projects</title>
      </path>`;
    }).join("");

    const markers = M.states.filter((g) => (g.w * g.h) < 2600 && by[g.code]).map((g) => {
      const s = by[g.code];
      const mw = estMw(s);
      const val = stateVal(mw);
      return `<circle class="us-marker t${s.tier}" data-state="${g.code}" cx="${g.cx}" cy="${g.cy}" r="6"
        tabindex="0" role="button" data-name="${esc(s.name)}" data-mw="${Math.round(mw)}"
        data-fac="${s.facilities}" data-proj="${s.projects}"
        aria-label="${esc(s.name)}: ${val} estimated load">
        <title>${esc(s.name)} — ${val} est. — ${fmt.n(s.facilities)} facilities — ${fmt.n(s.projects)} pipeline projects</title>
      </circle>`;
    }).join("");

    const topCodes = {};
    SL.slice().sort((a, b) => estMw(b) - estMw(a)).slice(0, 12).forEach((s) => { topCodes[s.code] = true; });
    const labels = M.states.filter((g) => topCodes[g.code] && g.w > 38 && g.h > 26).map((g) =>
      `<text class="us-label" x="${g.cx}" y="${g.cy + 3.4}" text-anchor="middle">${g.code}</text>`).join("");

    $("#stateMap").innerHTML = `<svg class="us-svg" viewBox="-60 0 1035 610" role="group"
      aria-label="Choropleth map of the United States coloured by estimated data center IT load">
      <g class="us-states">${paths}</g>
      <g class="us-labels">${labels}</g>
      <g class="us-markers">${markers}</g>
    </svg>`;
  }

  function renderStateMap() {
    const geo = state.mapMode !== "grid";
    $("#stateMap").classList.toggle("geo", geo);
    if (geo) renderStateGeo(); else renderStateGrid();
    bindMapTargets();

    const buckets = [
      { label: "< 250 MW", a: 0, b: 250 },
      { label: "250–750", a: 250, b: 750 },
      { label: "750–1.5k", a: 750, b: 1500 },
      { label: "1.5–3k", a: 1500, b: 3000 },
      { label: "3k+", a: 3000, b: stateMaxMw }
    ];
    $("#stateLegend").innerHTML = buckets.map((b) =>
      `<span><i style="background:${mapColor((b.a + b.b) / 2)}"></i>${b.label}</span>`).join("") +
      `<span class="spacer"></span>` +
      (geo ? `<span><i class="legend-marker"></i>small state marker</span>` : "") +
      `<span><i style="background:rgba(34,211,238,0.14);border:1px solid rgba(34,211,238,0.5)"></i>Tier 1</span>`;
  }

  $$("#mapToggle button").forEach((b) => b.addEventListener("click", () => {
    state.mapMode = b.dataset.map;
    $$("#mapToggle button").forEach((x) => x.classList.toggle("active", x === b));
    renderStateMap();
  }));

  function renderStateTop() {
    const rows = SL.slice().sort((a, b) => estMw(b) - estMw(a)).slice(0, 10);
    const max = estMw(rows[0]);
    $("#stateTop").innerHTML = rows.map((s) => {
      const mw = estMw(s);
      return `<div class="bar-row" title="${esc(s.name)}: ${fmt.n(mw)} MW estimated, ${fmt.n(s.facilities)} facilities">
        <div class="bar-name"><b>${s.code}</b> ${esc(s.name)}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${(mw / max) * 100}%"></div></div>
        <div class="bar-val">${(mw / 1000).toFixed(2)} GW</div>
      </div>`;
    }).join("");
  }

  function renderStatePipeline() {
    const rows = SL.slice().sort((a, b) => b.projects - a.projects).slice(0, 10);
    const max = rows[0].projects;
    $("#statePipeline").innerHTML = rows.map((s) => `
      <div class="bar-row" title="${esc(s.name)}: ${fmt.n(s.projects)} tracked buildings, ${fmt.n(s.facilities)} facilities">
        <div class="bar-name"><b>${s.code}</b> ${esc(s.name)}</div>
        <div class="bar-track"><div class="bar-fill alt" style="width:${(s.projects / max) * 100}%"></div></div>
        <div class="bar-val">${fmt.n(s.projects)}</div>
      </div>`).join("");
  }

  function renderStateTierMix() {
    const order = [1, 2, 3, 4];
    $("#stateTierMix").innerHTML = `<div class="tier-mix">` + order.map((t) => {
      const n = SL.filter((s) => s.tier === t).length;
      return `<div class="tier-mix-row">
        <span class="tier tier-${t}">${TIER[t].label}</span>
        <div class="tier-mix-track"><div class="tier-mix-fill" style="width:${(n / SL.length) * 100}%;background:${TIER[t].color}"></div></div>
        <b>${n}</b>
      </div>`;
    }).join("") + `</div>
      <div style="font-size:10.5px;color:var(--dim);margin-top:10px">Gigawatt-scale AI construction is concentrated in ${SL.filter((s) => s.tier === 1).length} jurisdictions; the long tail still hosts real facilities.</div>`;
  }

  function stateRows() {
    const q = state.sq.trim().toLowerCase();
    const rows = SL.filter((s) => {
      if (state.stier && String(s.tier) !== state.stier) return false;
      if (!q) return true;
      const hay = [s.name, s.code, s.region, s.grid, s.incentives, s.constraint, s.geology, s.method]
        .concat(s.operators, s.gcs, s.flagships).join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    const key = state.ssort;
    const val = (s) => key === "mw" ? estMw(s) : key === "name" ? s.name : s[key];
    rows.sort((a, b) => {
      const av = val(a), bv = val(b);
      if (typeof av === "string") return av.localeCompare(bv) * state.sdir;
      return (av - bv) * state.sdir;
    });
    return rows;
  }

  function renderStateTable() {
    const rows = stateRows();
    $$("thead th[data-ssort] .arrow").forEach((a) => {
      const th = a.closest("th");
      a.textContent = th.dataset.ssort === state.ssort ? (state.sdir === 1 ? "▲" : "▼") : "";
    });
    $("#stateMeta").innerHTML = `<b>${rows.length}</b> of ${SL.length} jurisdictions`;
    if (!rows.length) {
      $("#stateBody").innerHTML = '<tr><td colspan="8" class="empty">No state matches those filters.</td></tr>';
      return;
    }
    $("#stateBody").innerHTML = rows.map((s) => {
      const mw = estMw(s);
      return `<tr tabindex="0" data-state="${s.code}">
        <td><div class="cell-name"><b>${esc(s.name)}</b><span>${s.code} · ${esc(s.region)}</span></div></td>
        <td>${tierBadge(s.tier)}</td>
        <td class="num"><strong>${(mw / 1000).toFixed(2)} GW</strong><br><span style="color:var(--dim)">${fmt.n(mw)} MW est.</span></td>
        <td class="num">${fmt.n(s.facilities)}</td>
        <td class="num">${fmt.n(s.projects)}</td>
        <td style="font-size:11px;color:var(--muted)">${esc(s.grid)}</td>
        <td>${waterCell(s.water)}</td>
        <td style="font-size:11px;color:var(--dim);max-width:280px">${esc(s.constraint)}</td>
      </tr>`;
    }).join("");
    $$("#stateBody tr[data-state]").forEach((tr) => {
      tr.addEventListener("click", () => openStateDrawer(tr.dataset.state));
      tr.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openStateDrawer(tr.dataset.state); }
      });
    });
  }

  $$("thead th[data-ssort]").forEach((th) => th.addEventListener("click", () => {
    const k = th.dataset.ssort;
    if (state.ssort === k) state.sdir *= -1;
    else { state.ssort = k; state.sdir = k === "name" ? 1 : -1; }
    renderStateTable();
  }));

  $("#stateQ").addEventListener("input", (e) => { state.sq = e.target.value; renderStateTable(); });
  $("#stateTierSel").addEventListener("change", (e) => { state.stier = e.target.value; renderStateTable(); });

  function openStateDrawer(code) {
    const s = SL.filter((x) => x.code === code)[0];
    if (!s) return;
    const mw = estMw(s);
    const srcs = (window.STATE_SOURCES || []).map((x) =>
      `<a href="${esc(x.url)}" target="_blank" rel="noopener">${ICON.link}${esc(x.name)}</a>`).join("");
    const njCta = s.code === "NJ"
      ? `<button class="btn btn-primary nj-cta" id="njCta">${ICON.arrow}Open the New Jersey dossier</button>`
      : "";

    $("#drawerInner").innerHTML = `
      <div class="drawer-top">
        <div class="state-drawer-hero">
          <div class="code">${s.code}</div>
          <div>
            <h2>${esc(s.name)}</h2>
            <div class="drawer-loc">${esc(s.region)} · ${tierBadge(s.tier)} <span style="color:var(--dim)">${TIER[s.tier].name}</span></div>
          </div>
        </div>
        <button class="close" id="closeDrawer" aria-label="Close">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>

      <div class="drawer-stats">
        <div class="dstat"><span>Est. IT load</span><b>${(mw / 1000).toFixed(2)} GW</b><small>${fmt.n(mw)} MW · derived</small></div>
        <div class="dstat"><span>Facilities</span><b>${fmt.n(s.facilities)}</b><small>commercial sites</small></div>
        <div class="dstat"><span>Pipeline</span><b>${fmt.n(s.projects)}</b><small>building-level projects</small></div>
        <div class="dstat"><span>Water risk</span><b>${esc(s.water)}</b><small>cooling exposure</small></div>
      </div>

      ${njCta}

      <div class="drawer-section">
        <h3>Operating base</h3>
        <div class="fact-grid">
          <div class="fact"><span>Grid / utility</span><b>${esc(s.grid)}</b></div>
          <div class="fact"><span>Annual consumption</span><b>${s.twh} TWh · ${fmt.n(s.facilities)} facilities</b></div>
          <div class="fact"><span>Incentives</span><b>${esc(s.incentives)}</b></div>
          <div class="fact"><span>Water</span><b>${esc(s.water)} risk</b></div>
        </div>
      </div>

      <div class="drawer-section">
        <h3>Primary operators</h3>
        <div class="pill-row">${s.operators.map((o) => `<span class="pill">${esc(o)}</span>`).join("")}</div>
      </div>

      <div class="drawer-section">
        <h3>Flagship campuses</h3>
        <div class="flag-list">${s.flagships.map((f) =>
          `<div class="flag-item"><i></i><span>${esc(f)}</span></div>`).join("")}</div>
      </div>

      <div class="drawer-section">
        <h3>Construction profile</h3>
        <div class="anatomy">
          <div class="ana-row"><div class="ana-key"><span class="dot m"></span>Ground</div><div class="ana-val">${esc(s.geology)}</div></div>
          <div class="ana-row"><div class="ana-key"><span class="dot m"></span>Build method</div><div class="ana-val">${esc(s.method)}</div></div>
          <div class="ana-row"><div class="ana-key"><span class="dot r"></span>Active GCs</div><div class="ana-val">${s.gcs.map(esc).join(" · ")}</div></div>
          <div class="ana-row"><div class="ana-key"><span class="dot v"></span>Binding constraint</div><div class="ana-val">${esc(s.constraint)}</div></div>
        </div>
        <div class="conf-legend">
          <span><span class="dot r"></span>Reported contractor presence — not a confirmed contract on every site</span>
        </div>
      </div>

      <div class="drawer-section">
        <h3>How the load figure was derived</h3>
        <div class="note" style="border-left-color:#fbbf24;background:rgba(251,191,36,.045)">
          ${fmt.n(s.twh)} TWh/year of data-center electricity ÷ 8,760 h ÷ 0.65 utilisation ≈ <b>${fmt.n(mw)} MW</b> of nameplate IT load.
          This is a state-level estimate from consumption, not a contracted or metered capacity figure, and it is <b>not additive</b> with the announced MW on individual campuses.
        </div>
      </div>

      <div class="drawer-section">
        <h3>State-level sources</h3>
        <div class="src-list">${srcs}</div>
      </div>`;

    $("#drawer").classList.add("open");
    $("#backdrop").classList.add("open");
    document.body.style.overflow = "hidden";
    state.open = "state:" + s.code;
    $("#closeDrawer").addEventListener("click", closeDrawer);
    const cta = $("#njCta");
    if (cta) cta.addEventListener("click", () => { closeDrawer(); setView("nj"); });
  }

  /* ================================================================
     SITE MAP — real coordinates
     ================================================================ */
  const US_SITES = C.filter((c) => c.country === "USA" && typeof c.lat === "number");
  const NJ_SITES = ((window.NJ && window.NJ.projects) || []).map((p, i) =>
    Object.assign({}, p, { n: i + 1, mwNum: parseFloat(String(p.mw).replace(/[^0-9.]/g, "")) || 0 }));

  const NJ_ALL = ((window.NJ_FACILITIES && window.NJ_FACILITIES.facilities) || []);
  const NJALL_STATUS = [
    ["Operational", "#34d399"], ["Under construction", "#fbbf24"],
    ["Planned", "#64748b"], ["Paused", "#a78bfa"], ["Inactive", "#fb7185"]
  ];
  function njallColor(status) {
    const hit = NJALL_STATUS.filter((s) => s[0] === status)[0];
    return hit ? hit[1] : "#64748b";
  }

  const PRECISION = {
    site: { label: "Site", note: "Specific campus or street address" },
    municipality: { label: "Municipality", note: "Town or city centroid" },
    metro: { label: "Metro", note: "Metro-area placement" },
    county: { label: "County", note: "County-level placement" },
    undisclosed: { label: "Undisclosed", note: "No public location — not plotted" }
  };

  const SITE_STATUS = [
    ["Operational", "Operating"],
    ["Expanding", "Expanding"],
    ["Under construction", "Under construction"],
    ["Planned", "Planned"]
  ];

  function siteColor(status) {
    return (STATUS[status] || STATUS.Planned).color;
  }

  const LIFE_STAGES = [
    ["Announced / planned", "Site, capacity and timeline disclosed"],
    ["Permitted & financed", "Approvals, incentives and a power contract"],
    ["Under construction", "Groundworks, structure, envelope and fit-out"],
    ["Energisation & commissioning", "Substation energised, MEP tested, phased handover"],
    ["Operational", "Live load, tenants ramping up"],
    ["Expansion / retrofit", "New halls, densification or AI conversion"],
    ["Decommissioned / inactive", "Mothballed, repurposed or withdrawn"]
  ];

  function lifeCurrent(status) {
    const s = String(status || "").toLowerCase();
    if (s.indexOf("inactive") >= 0 || s.indexOf("decommission") >= 0) return 6;
    if (s.indexOf("expansion") >= 0 || s.indexOf("expanding") >= 0) return 5;
    if (s.indexOf("operational") >= 0 || s.indexOf("operating") >= 0 || s.indexOf("live") >= 0) return 4;
    if (s.indexOf("construction") >= 0 || s.indexOf("paused") >= 0) return 2;
    return 0;
  }

  function lifeHtml(status) {
    const cur = lifeCurrent(status);
    const steps = LIFE_STAGES.map(([label, note], i) => {
      const cls = i < cur ? "done" : i === cur ? "current" : "todo";
      const mark = i < cur ? "✓" : i === cur ? "●" : "○";
      const tag = i === cur ? " <b>now</b>" : "";
      return `<div class="life-step ${cls}"><span class="life-dot">${mark}</span><div><b>${esc(label)}${tag}</b><small>${esc(note)}</small></div></div>`;
    }).join("");
    return `<div class="life"><div class="life-head">Entire life, stage by stage</div>${steps}</div>`;
  }

  function siteMwOf(p) {
    return typeof p.mwNum === "number" ? p.mwNum : p.mw;
  }

  function coordsOf(p) {
    if (typeof p.lat !== "number") return "—";
    return p.lat.toFixed(4) + ", " + p.lon.toFixed(4);
  }

  function mapsHref(p, zoom) {
    return "https://www.google.com/maps?q=" + p.lat + "," + p.lon + "&z=" + (zoom || 13);
  }

  function coordsCell(p) {
    if (typeof p.lat !== "number") return `<td class="mono dim-cell">—</td>`;
    return `<td class="mono"><a class="maplink" href="${mapsHref(p)}" target="_blank" rel="noopener"
      title="Open ${coordsOf(p)} in Google Maps">${coordsOf(p)}</a></td>`;
  }

  function precisionOf(p) {
    return p.locPrecision || (typeof p.lat === "number" ? "municipality" : "undisclosed");
  }

  function precisionTag(p) {
    const k = precisionOf(p);
    return `<span class="prec prec-${k}">${(PRECISION[k] || PRECISION.municipality).label}</span>`;
  }

  function siteReadout(p, kind) {
    const el = $("#siteReadout");
    if (!el) return;
    if (!p) {
      el.innerHTML = kind === "njall"
        ? "Hover or focus a pin — all " + NJ_ALL.length + " tracked NJ facilities. Click for its register record"
        : kind === "nj"
        ? "Hover or focus a numbered pin — the key below the map names every site"
        : "Hover or focus a pin for its site, operator and coordinates";
      return;
    }
    if (kind === "njall") {
      el.innerHTML = `<b>${esc(p.name)}</b>` +
        `<span>${esc(p.company)}</span><span>${esc(p.city)}${p.county ? ", " + esc(p.county) + " County" : ""}</span>` +
        `<span>${p.mw ? fmt.n(p.mw) + " MW" : "capacity undisclosed"} · ${esc(p.status)}</span>` +
        `<span>${coordsOf(p)} · ${(PRECISION[precisionOf(p)] || PRECISION.municipality).label}</span>`;
      return;
    }
    const mw = kind === "nj" ? p.mw : fmt.n(p.mw) + " MW";
    el.innerHTML = `<b>${esc(p.name)}</b>` +
      (kind === "nj" ? `<span>${esc(p.city || "")}</span>` : `<span>${esc(p.operator)}</span><span>${esc(p.city)}, ${esc(p.state)}</span>`) +
      `<span>${esc(mw)}</span>` +
      `<span>${coordsOf(p)} · ${(PRECISION[precisionOf(p)] || PRECISION.municipality).label}</span>`;
  }

  function pathBBox(d) {
    const nums = d.match(/-?\d+(?:\.\d+)?/g).map(Number);
    let minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
    for (let i = 0; i + 1 < nums.length; i += 2) {
      const x = nums[i], y = nums[i + 1];
      if (x < minx) minx = x; if (x > maxx) maxx = x;
      if (y < miny) miny = y; if (y > maxy) maxy = y;
    }
    return { minx: minx, miny: miny, w: maxx - minx, h: maxy - miny };
  }

  const PIN_LABEL = {
    hyperion: [0, -17], ashburn: [0, -16], frontier: [11, 5],
    rainier: [0, -15], "stargate-abilene": [-11, 16]
  };
  const PIN_SHORT = { ashburn: "Ashburn", "stargate-abilene": "Stargate Abilene", frontier: "Frontier" };

  function renderUSSiteMap() {
    const M = window.US_MAP;
    const proj = window.US_GEO.project;
    const by = {};
    SL.forEach((s) => { by[s.code] = s; });

    const backdrop = M.states.map((g) =>
      by[g.code] ? `<path class="us-state ghost" data-state="${g.code}" d="${g.d}" aria-hidden="true"></path>` : "").join("");

    const maxMw = Math.max.apply(null, US_SITES.map((c) => c.mw));
    const pins = US_SITES.map((c) => {
      const xy = proj(c.lon, c.lat);
      const r = 3.4 + Math.sqrt(c.mw / maxMw) * 9.4;
      const approx = c.locPrecision && c.locPrecision !== "site" ? " approx" : "";
      return `<g class="site-pin" data-pin="us:${esc(c.id)}" data-kind="us" data-id="${esc(c.id)}" tabindex="0" role="button"
        aria-label="${esc(c.name)}, ${esc(c.operator)} — ${esc(c.city)}, ${esc(c.state)} — ${fmt.n(c.mw)} MW">
        <circle class="pin-hit" cx="${xy[0]}" cy="${xy[1]}" r="${r + 8}"></circle>
        <circle class="pin-ring" cx="${xy[0]}" cy="${xy[1]}" r="${r + 3.5}"></circle>
        <circle class="pin-dot${approx}" cx="${xy[0]}" cy="${xy[1]}" r="${r}" fill="${siteColor(c.status)}"></circle>
        <title>${esc(c.name)} · ${esc(c.operator)} · ${esc(c.city)}, ${esc(c.state)} · ${fmt.n(c.mw)} MW · ${coordsOf(c)}</title>
      </g>`;
    }).join("");

    const labels = US_SITES.filter((c) => c.mw >= 1200 && PIN_LABEL[c.id]).map((c) => {
      const xy = proj(c.lon, c.lat);
      const o = PIN_LABEL[c.id];
      return `<text class="site-label" x="${(xy[0] + o[0]).toFixed(1)}" y="${(xy[1] + o[1]).toFixed(1)}"
        text-anchor="middle">${esc(PIN_SHORT[c.id] || c.name)}</text>`;
    }).join("");

    $("#sitesMap").className = "sites-map";
    $("#sitesMap").innerHTML = `<svg class="us-svg site-svg" viewBox="-60 0 1035 610" role="group"
      aria-label="Map of tracked United States data center campuses, sized by announced load">
      <g class="us-states">${backdrop}</g>
      <g class="site-labels">${labels}</g>
      <g class="site-pins">${pins}</g>
    </svg>`;
  }

  function renderNJSiteMap() {
    const M = window.US_MAP;
    const proj = window.US_GEO.project;
    const nj = M.states.filter((g) => g.code === "NJ")[0];
    const bb = pathBBox(nj.d);
    const pad = 3.5;
    const vb = [bb.minx - pad, bb.miny - pad, bb.w + pad * 2, bb.h + pad * 2].map((v) => v.toFixed(2)).join(" ");

    const pins = NJ_SITES.filter((p) => typeof p.lat === "number").map((p) => {
      const xy = proj(p.lon, p.lat);
      return `<g class="site-pin nj-pin" data-pin="nj:${p.n}" data-kind="nj" data-n="${p.n}" tabindex="0" role="button"
        aria-label="${esc(p.name)} — ${esc(p.city)} — ${esc(p.mw)}">
        <circle class="pin-hit" cx="${xy[0].toFixed(2)}" cy="${xy[1].toFixed(2)}" r="2.2"></circle>
        <circle class="pin-dot" cx="${xy[0].toFixed(2)}" cy="${xy[1].toFixed(2)}" r="1.05" fill="${siteColor(p.status)}"></circle>
        <text class="pin-num" x="${xy[0].toFixed(2)}" y="${(xy[1] + 0.36).toFixed(2)}" text-anchor="middle">${p.n}</text>
        <title>${esc(p.name)} · ${esc(p.city)} · ${esc(p.mw)} · ${coordsOf(p)}</title>
      </g>`;
    }).join("");

    $("#sitesMap").className = "sites-map nj-zoom";
    $("#sitesMap").innerHTML = `<svg class="us-svg nj-svg" viewBox="${vb}" role="group"
      aria-label="Map of New Jersey with numbered data center project pins">
      <path class="nj-outline" d="${nj.d}"></path>
      <g class="site-pins">${pins}</g>
    </svg>`;
  }

  function renderNJAllMap() {
    const M = window.US_MAP;
    const proj = window.US_GEO.project;
    const nj = M.states.filter((g) => g.code === "NJ")[0];
    const bb = pathBBox(nj.d);
    const pad = 3.5;
    const vb = [bb.minx - pad, bb.miny - pad, bb.w + pad * 2, bb.h + pad * 2].map((v) => v.toFixed(2)).join(" ");

    const pins = NJ_ALL.map((p) => {
      const xy = proj(p.lon, p.lat);
      const r = p.mw ? Math.min(1.25, 0.5 + Math.sqrt(p.mw / 150) * 0.75) : 0.5;
      return `<g class="site-pin njall-pin" data-pin="njall:${p.id}" data-kind="njall" data-id="${p.id}" tabindex="0" role="button"
        aria-label="${esc(p.name)} — ${esc(p.company)} — ${esc(p.city)} — ${p.mw ? fmt.n(p.mw) + " MW" : "capacity undisclosed"}">
        <circle class="pin-hit" cx="${xy[0].toFixed(2)}" cy="${xy[1].toFixed(2)}" r="1.7"></circle>
        <circle class="pin-ring" cx="${xy[0].toFixed(2)}" cy="${xy[1].toFixed(2)}" r="${(r + 0.45).toFixed(2)}"></circle>
        <circle class="pin-dot" cx="${xy[0].toFixed(2)}" cy="${xy[1].toFixed(2)}" r="${r.toFixed(2)}" fill="${njallColor(p.status)}"></circle>
        <title>${esc(p.name)} · ${esc(p.company)} · ${esc(p.city)}${p.county ? ", " + esc(p.county) + " County" : ""} · ${p.mw ? fmt.n(p.mw) + " MW" : "capacity undisclosed"} · ${coordsOf(p)}</title>
      </g>`;
    }).join("");

    $("#sitesMap").className = "sites-map nj-zoom";
    $("#sitesMap").innerHTML = `<svg class="us-svg nj-svg" viewBox="${vb}" role="group"
      aria-label="Map of all ${NJ_ALL.length} tracked New Jersey data center facilities">
      <path class="nj-outline" d="${nj.d}"></path>
      <g class="site-pins">${pins}</g>
    </svg>`;
  }

  function bindSitePins() {
    $$("#sitesMap .site-pin").forEach((g) => {
      const kind = g.dataset.kind;
      const find = () => kind === "us"
        ? US_SITES.filter((c) => c.id === g.dataset.id)[0]
        : kind === "njall"
          ? NJ_ALL.filter((p) => String(p.id) === g.dataset.id)[0]
          : NJ_SITES.filter((p) => String(p.n) === g.dataset.n)[0];
      const p = find();
      const show = () => { siteReadout(p, kind); hotPin(g.dataset.pin, true); };
      const hide = () => { siteReadout(null, state.siteLayer); hotPin(g.dataset.pin, false); };
      g.addEventListener("mouseenter", show);
      g.addEventListener("focus", show);
      g.addEventListener("mouseleave", hide);
      g.addEventListener("blur", hide);
      g.addEventListener("click", () => activateSite(g.dataset.kind, g.dataset.id || g.dataset.n));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateSite(g.dataset.kind, g.dataset.id || g.dataset.n);
        }
      });
    });
  }

  function hotPin(key, on) {
    $$(`#sitesMap .site-pin[data-pin="${String(key).replace(/"/g, "")}"]`).forEach((g) => g.classList.toggle("hot", on));
  }

  function activateSite(kind, id) {
    if (kind === "us") { openDrawer(id); return; }
    state.siteSel = String(id);
    renderNJDetail();
    $$("#sitesMap .site-pin").forEach((g) => {
      const key = kind === "njall" ? g.dataset.id : g.dataset.n;
      g.classList.toggle("sel", g.dataset.kind === kind && String(key) === String(id));
    });
    $$("#siteBody tr").forEach((tr) => {
      const key = kind === "njall" ? tr.dataset.id : tr.dataset.n;
      tr.classList.toggle("sel", String(key) === String(id) && !!key);
    });
  }

  function renderNJDetail() {
    const box = $("#siteDetail");
    if (!box) return;
    if (state.siteLayer === "us") { box.innerHTML = ""; return; }
    if (state.siteLayer === "njall") {
      const f = NJ_ALL.filter((x) => String(x.id) === String(state.siteSel))[0];
      if (!f) {
        box.innerHTML = `<div class="note" style="margin-top:14px">Select a pin or a row to see the full register record — operator, municipality, county, capacity and source.</div>`;
        return;
      }
      const row = (k, v) => v ? `<div class="nv"><span>${k}</span><b>${esc(v)}</b></div>` : "";
      box.innerHTML = `
        <div class="site-detail">
          <div class="sd-head"><span class="sd-n">NJ</span><div><b>${esc(f.name)}</b><small>${esc(f.company)}</small></div></div>
          <div class="nv"><span>Status</span><b>${esc(f.status)}</b></div>
          <div class="nv"><span>Capacity</span><b>${f.mw ? fmt.n(f.mw) + " MW" : "Undisclosed"}</b></div>
          ${row("Municipality", f.city)}
          ${row("County", f.county ? f.county + " County" : "")}
          ${row("Type", f.type)}
          ${row("Tier", f.tier)}
          ${row("Source tier", f.srcTier)}
          ${f.deepProject ? row("Deep project", f.deepProject) : ""}
          ${f.builder ? row("Builder", f.builder) : ""}
          ${f.tenantNote ? row("Tenant", f.tenantNote) : ""}
          ${f.legalNote ? row("Legal", f.legalNote) : ""}
          ${f.maintNote ? row("Maintenance", f.maintNote) : ""}
          ${f.opsNote ? row("Operator notes", f.opsNote) : ""}
          ${row("Research status", f.researchStatus || "register-only")}
          ${row("Commissioning", f.cx || "Undisclosed by name in current research.")}
          <div class="nv"><span>Coordinates</span><b class="mono"><a class="maplink" href="${mapsHref(f, 14)}" target="_blank" rel="noopener">${coordsOf(f)}</a></b></div>
          <div class="nv"><span>Precision</span><b>${(PRECISION[precisionOf(f)] || PRECISION.municipality).label}</b></div>
          <div class="sd-foot">Source: ${esc(f.source)} register · confidence <span class="conf conf-reported">${esc(f.confidence)}</span> · <a class="maplink" href="https://dcmap.us/?id=${10000000 + Number(f.id)}" target="_blank" rel="noopener">dcmap.us record</a></div>
          ${lifeHtml(f.status)}
        </div>`;
      return;
    }
    const p = NJ_SITES.filter((x) => String(x.n) === String(state.siteSel))[0];
    if (!p) {
      box.innerHTML = `<div class="note" style="margin-top:14px">Select a numbered pin or a row to see the land, builder, power and cooling record for that project.</div>`;
      return;
    }
    const row = (k, v) => v ? `<div class="nv"><span>${k}</span><b>${esc(v)}</b></div>` : "";
    box.innerHTML = `
      <div class="site-detail">
        <div class="sd-head"><span class="sd-n">${p.n}</span><div><b>${esc(p.name)}</b><small>${esc(p.city || "")}</small></div></div>
        <div class="nv"><span>Status</span><b>${esc(p.status)}</b></div>
        <div class="nv"><span>Capacity</span><b>${esc(p.mw)}</b></div>
        <div class="nv"><span>Coordinates</span><b class="mono">${typeof p.lat === "number"
          ? `<a class="maplink" href="${mapsHref(p, 14)}" target="_blank" rel="noopener">${coordsOf(p)}</a>`
          : "—"}</b></div>
        <div class="nv"><span>Precision</span><b>${(PRECISION[precisionOf(p)] || PRECISION.municipality).label}</b></div>
        ${row("Developer", p.developer)}
        ${row("General contractor", p.gc)}
        ${row("Power", p.power)}
        ${row("Cooling", p.cooling)}
        ${row("Land", p.land)}
        ${(() => { const r = window.NJ_RESEARCH && window.NJ_RESEARCH.projects[p.name];
          return r ? row("Workforce", r.workforce.split(".")[0] + ".") + row("Legal", r.legal[0] ? r.legal[0].what.split(".")[0] + "." : "") : ""; })()}
        ${lifeHtml(p.status)}
        <p class="sd-body">${esc(p.detail)}</p>
        <div class="sd-foot">Confidence: <span class="conf conf-${esc(p.confidence)}">${esc(p.confidence)}</span></div>
      </div>`;
  }

  function renderSiteLegend() {
    const el = $("#siteLegend");
    if (state.siteLayer === "nj") {
      el.innerHTML = `<div class="legend-key">${NJ_SITES.map((p) => `
        <button class="legend-site${String(p.n) === String(state.siteSel) ? " sel" : ""}" data-n="${p.n}">
          <i>${p.n}</i><span>${esc(p.name)}</span><small>${esc(p.city || "location undisclosed")}</small>
        </button>`).join("")}</div>`;
      $$("#siteLegend .legend-site").forEach((b) => b.addEventListener("click", () => activateSite("nj", b.dataset.n)));
      return;
    }
    if (state.siteLayer === "njall") {
      const counts = {};
      NJ_ALL.forEach((p) => { counts[p.status] = (counts[p.status] || 0) + 1; });
      el.innerHTML = NJALL_STATUS.filter(([k]) => counts[k]).map(([k, color]) =>
        `<span><i class="status-dot" style="background:${color}"></i>${esc(k)} — ${counts[k]}</span>`).join("") +
        `<span class="spacer"></span><span>dot size = reported MW (undisclosed = smallest)</span>`;
      return;
    }
    el.innerHTML = SITE_STATUS.map(([k, label]) =>
      `<span><i class="status-dot" style="background:${siteColor(k)}"></i>${label}</span>`).join("") +
      `<span class="spacer"></span>` +
      `<span><i class="size-demo s"></i><i class="size-demo l"></i>pin size = announced MW</span>` +
      `<span><i class="ring-demo"></i>municipality / metro centroid</span>`;
  }

  function siteRows() {
    if (state.siteLayer === "njall") return NJ_ALL.slice().sort((a, b) => (b.mw || 0) - (a.mw || 0));
    return state.siteLayer === "nj" ? NJ_SITES : US_SITES.slice().sort((a, b) => b.mw - a.mw);
  }

  function renderSiteTable() {
    const nj = state.siteLayer === "nj";
    const njall = state.siteLayer === "njall";
    $("#siteListTitle").textContent = njall ? "New Jersey — full facility register" : nj ? "New Jersey projects" : "Tracked US campuses";
    $("#siteListSub").textContent = njall
      ? "Every tracked NJ facility, largest first · coordinates open in Maps · click a row for its register record"
      : nj
      ? "The ten named projects in the state dossier · coordinates open in Maps · click a row for its build record"
      : "Sorted by announced load · coordinates open in Maps · click a row for the full build record";

    const rows = siteRows();
    if (!rows.length) {
      $("#siteBody").innerHTML = `<tr><td colspan="8"><div class="empty">No sites with coordinates.</div></td></tr>`;
      $("#siteMeta").innerHTML = "";
      return;
    }
    $("#siteBody").innerHTML = rows.map((p, ri) => {
      if (njall) {
        return `<tr data-id="${p.id}" data-kind="njall" data-pin="njall:${p.id}" tabindex="0">
          <td class="mono num-cell">${ri + 1}</td>
          <td><div class="cell-name"><b>${esc(p.name)}</b><span>${esc(p.city)}${p.county ? ", " + esc(p.county) + " Co." : ""}</span></div></td>
          <td>${esc(p.company)}</td>
          <td>${esc(p.city)}${p.county ? " · " + esc(p.county) + " Co." : ""}</td>
          <td class="mono">${p.mw ? fmt.n(p.mw) + " MW" : "—"}</td>
          <td>${esc(p.status)}</td>
          ${coordsCell(p)}
          <td>${precisionTag(p)}</td>
        </tr>`;
      }
      if (nj) {
        return `<tr data-n="${p.n}" data-pin="nj:${p.n}" tabindex="0">
          <td class="mono num-cell">${p.n}</td>
          <td><div class="cell-name"><b>${esc(p.name)}</b><span>${esc(p.status)}</span></div></td>
          <td>${esc((p.developer || "").split(",")[0])}</td>
          <td>${esc(p.city || "—")}</td>
          <td class="mono">${esc(p.mw)}</td>
          <td>${esc(p.status)}</td>
          ${coordsCell(p)}
          <td>${precisionTag(p)}</td>
        </tr>`;
      }
      return `<tr data-id="${esc(p.id)}" data-pin="us:${esc(p.id)}" tabindex="0">
        <td class="mono num-cell">${US_SITES.slice().sort((a, b) => b.mw - a.mw).indexOf(p) + 1}</td>
        <td><div class="cell-name"><b>${esc(p.name)}</b><span>${esc(p.city)}, ${esc(p.state)}</span></div></td>
        <td>${esc(p.operator)}</td>
        <td>${esc(p.city)}, ${esc(p.state)}</td>
        <td><div class="num"><strong>${fmt.n(p.mw)}</strong> MW</div></td>
        <td>${esc(p.status)}</td>
        ${coordsCell(p)}
        <td>${precisionTag(p)}</td>
      </tr>`;
    }).join("");

    $$("#siteBody tr").forEach((tr) => {
      const key = tr.dataset.pin;
      tr.addEventListener("mouseenter", () => hotPin(key, true));
      tr.addEventListener("mouseleave", () => hotPin(key, false));
      tr.querySelectorAll("a.maplink").forEach((a) => {
        a.addEventListener("click", (e) => e.stopPropagation());
        a.addEventListener("keydown", (e) => e.stopPropagation());
      });
      tr.addEventListener("click", () => activateSite(tr.dataset.kind
        ? tr.dataset.kind
        : (tr.dataset.n ? "nj" : "us"), tr.dataset.n || tr.dataset.id));
      tr.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateSite(tr.dataset.kind ? tr.dataset.kind : (tr.dataset.n ? "nj" : "us"), tr.dataset.n || tr.dataset.id);
        }
      });
    });

    const total = rows.reduce((a, p) => a + (typeof p.mw === "number" ? p.mw : (p.mwNum || 0)), 0);
    const exact = rows.filter((p) => precisionOf(p) === "site").length;
    $("#siteMeta").innerHTML = njall
      ? `<b>${rows.length}</b> facilities · <b>${new Set(rows.map((p) => p.county).filter(Boolean)).size}</b> counties · <b>${(rows.filter((p) => p.additive).reduce((a, p) => a + (p.mw || 0), 0) / 1000).toFixed(2)} GW</b> reported (additive)`
      : nj
      ? `<b>${rows.length}</b> projects · <b>${NJ_SITES.filter((p) => typeof p.lat === "number").length}</b> plotted · <b>${exact}</b> site-level`
      : `<b>${rows.length}</b> sites · <b>${(total / 1000).toFixed(1)} GW</b> announced · <b>${exact}</b> site-level`;
  }

  function renderSitePrecision() {
    const order = ["site", "municipality", "metro", "county", "undisclosed"];
    $("#sitePrecision").innerHTML = order.map((k) => `
      <div class="prec-row"><span class="pdot pdot-${k}"></span><div><b>${PRECISION[k].label}</b><small>${PRECISION[k].note}</small></div></div>`).join("") +
      `<div class="note" style="margin-top:12px">A filled pin is a real site. A hollow pin is a centroid — the facility is somewhere inside that town or metro, not at the marker's exact point.</div>`;
  }

  function renderSites() {
    const nj = state.siteLayer === "nj";
    const njall = state.siteLayer === "njall";
    $("#siteMapTitle").textContent = njall ? "New Jersey — every tracked facility" : nj ? "New Jersey project map" : "Tracked US campuses";
    $("#siteMapSub").textContent = njall
      ? "All " + NJ_ALL.length + " facilities in the NJ register at published site coordinates, zoomed to the state outline"
      : nj
      ? "Ten named projects at municipality or site coordinates, zoomed to the state outline"
      : "25 US campuses at site or municipality coordinates, projected onto the Albers USA canvas";
    $("#siteCount").textContent = njall ? NJ_ALL.length + " facilities" : nj ? "10 projects" : US_SITES.length + " sites";
    if (njall) { renderNJAllMap(); } else if (nj) { renderNJSiteMap(); } else { renderUSSiteMap(); }
    bindSitePins();
    renderSiteLegend();
    renderSiteTable();
    renderSitePrecision();
    renderNJDetail();
    siteReadout(null, state.siteLayer);
  }

  $$("#siteLayer button").forEach((b) => b.addEventListener("click", () => {
    state.siteLayer = b.dataset.layer;
    state.siteSel = null;
    $$("#siteLayer button").forEach((x) => x.classList.toggle("active", x === b));
    renderSites();
  }));

  const toSites = $("#toSites");
  if (toSites) toSites.addEventListener("click", () => setView("sites"));

  /* ================================================================
     NEW JERSEY DOSSIER
     ================================================================ */
  function renderNj() {
    const N = window.NJ;
    if (!N) return;

    $("#njIntro").innerHTML = `<b>${esc(N.meta.standfirst)}</b>`;

    $("#njStats").innerHTML = N.headline.map((h) =>
      `<div><span>${esc(h.label)}</span><b>${esc(h.value)}${h.unit ? ` <small style="font-size:12px;color:var(--muted)">${esc(h.unit)}</small>` : ""}</b><small>${esc(h.note)}</small></div>`).join("");

    $("#njCounts").innerHTML = N.counts.map((c) => `
      <tr>
        <td>${esc(c.source)}</td>
        <td class="mono" style="color:var(--text);white-space:nowrap">${esc(c.count)}</td>
        <td>${esc(c.basis)}</td>
        <td class="mono" style="white-space:nowrap">${esc(c.date)}</td>
      </tr>`).join("");

    $("#njThesis").innerHTML = N.meta.thesis.map((t, i) => `
      <div class="nj-thesis-item"><span class="n">0${i + 1}</span><p>${esc(t)}</p></div>`).join("");

    $("#njCounties").innerHTML = N.counties.map((c) => `
      <tr>
        <td>${esc(c.name)}</td>
        <td class="num">${c.facilities}</td>
        <td class="num">${c.mw == null ? "—" : fmt.n(c.mw)}</td>
        <td>${esc(c.note)}</td>
      </tr>`).join("");

    const mwCounties = N.counties.filter((c) => c.mw != null).sort((a, b) => b.mw - a.mw);
    const maxMw = Math.max.apply(null, mwCounties.map((c) => c.mw));
    $("#njCountyBars").innerHTML = mwCounties.map((c) => `
      <div class="bar-row">
        <div class="bar-name"><b>${esc(c.name)}</b> <span style="color:var(--dim)">${c.facilities} sites</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${(c.mw / maxMw) * 100}%"></div></div>
        <div class="bar-val">${fmt.n(c.mw)} MW</div>
      </div>`).join("");

    $("#njLifecycle").innerHTML = N.lifecycle.map((p) => `
      <div class="nj-phase">
        <div class="nj-phase-head">
          <span class="nj-phase-n">${esc(p.n)}</span>
          <div>
            <b>${esc(p.name)}</b>
            <span class="nj-time">${esc(p.timing)} from notice to proceed</span>
          </div>
          <span class="nj-conf"><span class="dot ${p.confidence === "verified" ? "v" : p.confidence === "reported" ? "r" : "m"}"></span>${esc(p.confidence)}</span>
        </div>
        <div class="nj-phase-body">
          <div class="nj-phase-parties"><span>Who is in the room</span>${esc(p.parties)}</div>
          <div class="nj-phase-nj"><span>New Jersey reality</span>${esc(p.nj)}</div>
        </div>
      </div>`).join("");

    $("#njProjects").innerHTML = N.projects.map((p) => `
      <tr>
        <td><div class="cell-name"><b>${esc(p.name)}</b><span>${esc(p.city)}</span></div></td>
        <td class="num" style="color:var(--text)">${esc(p.mw)}</td>
        <td><span class="status ${p.status.indexOf("construction") > -1 ? "uc" : "op"}"><i></i>${esc(p.status)}</span></td>
        <td><div class="nj-cell"><b>${esc(p.developer)}</b><span>${esc(p.land)}</span></div></td>
        <td><div class="nj-cell"><b>${esc(p.gc)}</b><span>${esc(p.power)}; ${esc(p.cooling)}</span></div></td>
        <td><div class="nj-cell"><span>${esc(p.detail)}</span><span class="nj-cost">${esc(p.cost)}</span></div></td>
      </tr>`).join("");

    const R = window.NJ_RESEARCH;
    if (R && $("#njResearch")) {
      const confDot = (c) => `<span class="dot ${c === "verified" ? "v" : "r"}"></span>`;
      const block = (label, inner) => `<div class="njr-block"><div class="njr-label">${label}</div>${inner}</div>`;
      $("#njResearch").innerHTML =
        `<p class="njr-note">${esc(R.note)}</p>` +
        N.projects.map((p) => {
          const r = R.projects[p.name];
          if (!r) return "";
          const contracts = r.contracts.map((c) =>
            `<div class="njr-line">${confDot(c.conf)}<span><b>${esc(c.who)}</b> — ${esc(c.what)} <span class="njr-amt">${esc(c.amount)}</span></span></div>`).join("");
          const legal = r.legal.map((l) =>
            `<div class="njr-line">${confDot(l.conf)}<span>${esc(l.what)}</span></div>`).join("");
          const srcs = (r.sources || []).map((s) =>
            `<a class="maplink" href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(" · ");
          return `<div class="njr-project">
            <div class="njr-head"><div><b>${esc(p.name)}</b><small>${esc(p.city)} · ${esc(p.mw)}</small></div><span class="nj-conf">${confDot(r.contracts[0] ? r.contracts[0].conf : "reported")}${esc(r.contracts[0] ? r.contracts[0].conf : "reported")}</span></div>
            <div class="njr-grid">
              ${block("Who built it", `<p>${esc(r.builder)}</p>`)}
              ${block("Workforce — how many", `<p>${esc(r.workforce)}</p>`)}
              ${block("Who got contracts · how much", contracts)}
              ${block("Legal record", legal)}
              ${(() => { const t = window.NJ_TRADES && window.NJ_TRADES[p.name];
                return t && t.length ? `<div class="njr-block njr-wide">${block("Trade packages &amp; equipment (§6)", t.map((x) =>
                  `<div class="njr-line">${confDot(x.conf)}<span><b>${esc(x.trade)}:</b> ${esc(x.firm)} <span class="njr-amt">${esc(x.amount)}</span></span></div>`).join(""))}</div>` : ""; })()}
              ${(() => { const m = window.NJ_MAINTENANCE && window.NJ_MAINTENANCE[p.name];
                return m ? `<div class="njr-block njr-wide">${block("Who maintains it after build (§9)", `<p>${esc(m.model)}</p>` + m.lines.map((l) =>
                  `<div class="njr-line">${confDot(l.conf)}<span>${esc(l.what)}</span></div>`).join(""))}</div>` : ""; })()}
              ${(() => { const o = window.NJ_ORIGIN && window.NJ_ORIGIN[p.name];
                return o ? `<div class="njr-block njr-wide"><div class="njr-label">Origin, design, commissioning, tenants &amp; transfers (§§1/4/7/8/11)</div>` +
                  [["Whose idea it was", o.origin], ["Design team", o.design], ["Commissioning", o.commissioning], ["Tenants / anchor contract", o.tenants], ["Ownership transfers", o.transfers], ["Promised vs delivered", (window.NJ_VERIFY && window.NJ_VERIFY[p.name]) || ""]].filter(([, v]) => v).map(([k, v]) =>
                    `<div class="njr-line"><span style="flex:none;width:150px;color:var(--cyan);font-size:10px;letter-spacing:.05em;text-transform:uppercase;padding-top:2px">${k}</span><span>${esc(v)}</span></div>`).join("") + `</div>` : ""; })()}
            </div>
            <div class="njr-src">Sources: ${srcs}</div>
          </div>`;
        }).join("") +
        `<div class="njr-statewide"><div class="njr-label">Statewide legal climate (not project-specific)</div>` +
        R.statewideLegal.map((l) =>
          `<div class="njr-line">${confDot(l.conf)}<span>${esc(l.what)}</span></div>`).join("") + `</div>`;
    }

    if (window.NJ_ACTORS && $("#njActors")) {
      $("#njActors").innerHTML = window.NJ_ACTORS.map((a) => `
        <tr>
          <td><div class="cell-name"><b>${esc(a[0])}</b></div></td>
          <td>${esc(a[1])}</td>
          <td>${esc(a[2])}</td>
          <td><div class="nj-cell">${esc(a[3])}</div></td>
          <td><span class="nj-conf"><span class="dot ${a[4] === "verified" ? "v" : "r"}"></span>${esc(a[4])}</span></td>
        </tr>`).join("");
      const tag = $("#njActorTag");
      if (tag) tag.textContent = window.NJ_ACTORS.length + " actors";
    }

    $("#njLand").innerHTML = N.land.map((l) => `
      <tr>
        <td>${esc(l.site)}</td>
        <td>${esc(l.prior)}</td>
        <td>${esc(l.assembled)}${l.broker && l.broker !== "Not disclosed" ? `<br><span style="color:var(--dim);font-size:10.5px">${esc(l.broker)}</span>` : ""}</td>
        <td>${esc(l.now)}</td>
      </tr>`).join("");

    $("#njPolicy").innerHTML = N.policy.map((p) => `
      <div class="nj-policy-item">
        <div class="nj-policy-date">${esc(p.date)}</div>
        <div>
          <b>${esc(p.instrument)}</b>
          <p>${esc(p.effect)}</p>
          <span class="tag">${esc(p.status)}</span>
        </div>
      </div>`).join("");

    $("#njOpposition").innerHTML = N.opposition.map((o) => `
      <div class="nj-opp">
        <div class="card-head" style="margin-bottom:8px">
          <div><div class="card-title">${esc(o.place)}</div><div class="card-sub">${esc(o.status)}</div></div>
        </div>
        <div class="nj-opp-row"><span>Trigger</span>${esc(o.trigger)}</div>
        <div class="nj-opp-row"><span>What happened</span>${esc(o.what)}</div>
      </div>`).join("");

    $("#njSources").innerHTML = N.sources.map((s) =>
      `<a href="${esc(s.url)}" target="_blank" rel="noopener">${ICON.link}${esc(s.name)}</a>`).join("");
  }

  /* ================================================================
     ANATOMY
     ================================================================ */
  function renderGantt() {
    const start = { 0: 0, 1: 2, 2: 4, 3: 10, 4: 16, 5: 19, 6: 22, 7: 28, 8: 30, 9: 33 };
    const end = { 0: 18, 1: 14, 2: 16, 3: 18, 4: 21, 5: 28, 6: 32, 7: 33, 8: 36, 9: 36 };
    const axis = [0, 6, 12, 18, 24, 30, 36].map((m) => `<span>${m === 0 ? "M0" : "M" + m}</span>`).join("");
    const rows = D.phases.map((p) => {
      const s = start[p.n], e = end[p.n];
      return `<div class="gantt-row" title="${esc(p.name)}: month ${s}–${e} · ${esc(p.crew)} crew">
        <div class="gantt-name"><b>${p.n}</b> · ${esc(p.name)}</div>
        <div class="gantt-track">
          <div class="gantt-bar" style="left:${(s / 36) * 100}%;width:${((e - s) / 36) * 100}%;background:${p.color}"></div>
        </div>
      </div>`;
    }).join("");
    const ticks = [0, 6, 12, 18, 24, 30, 36].map((m) =>
      `<div class="gantt-now" style="left:${(m / 36) * 100}%;background:rgba(148,163,184,.10);box-shadow:none"></div>`).join("");
    $("#phaseGantt").innerHTML = `<div class="gantt">
      <div class="gantt-head"><span>Phase</span><span class="gantt-axis" style="grid-template-columns:repeat(7,1fr)">${axis}</span></div>
      ${rows}
    </div>
    <div style="position:relative;height:14px;margin-left:202px;margin-top:2px">${ticks}</div>
    <div class="gantt-legend">
      ${D.phases.map((p) => `<span><i style="background:${p.color}"></i>${esc(p.name)}</span>`).join("")}
    </div>`;
  }

  function renderRamp() {
    const W = 620, H = 260, L = 44, R = 16, T = 14, B = 30;
    const maxW = 4000, maxM = 36;
    const x = (m) => L + (m / maxM) * (W - L - R);
    const y = (w) => H - B - (w / maxW) * (H - T - B);
    const pts = D.ramp.map((p) => `${x(p.m)},${y(p.w)}`).join(" ");
    const area = `${L},${H - B} ${pts} ${x(36)},${H - B}`;
    const grid = [0, 1000, 2000, 3000, 4000].map((v) =>
      `<line x1="${L}" y1="${y(v)}" x2="${W - R}" y2="${y(v)}" stroke="rgba(148,163,184,.09)" stroke-dasharray="2 4"/>
       <text x="${L - 8}" y="${y(v) + 3}" text-anchor="end" fill="#5f7189" font-size="9">${v / 1000}k</text>`).join("");
    const dots = D.ramp.map((p) => `<circle cx="${x(p.m)}" cy="${y(p.w)}" r="2.6" fill="#22d3ee"><title>Month ${p.m}: ${fmt.n(p.w)} workers</title></circle>`).join("");
    const labels = [0, 6, 12, 18, 24, 30, 36].map((m) =>
      `<text x="${x(m)}" y="${H - B + 15}" text-anchor="middle" fill="#5f7189" font-size="9">M${m}</text>`).join("");
    $("#rampChart").innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block" role="img" aria-label="Construction workforce ramp">
      <defs><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#22d3ee" stop-opacity=".38"/><stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
      </linearGradient></defs>
      ${grid}
      <polygon points="${area}" fill="url(#rg)"></polygon>
      <polyline points="${pts}" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linejoin="round"></polyline>
      ${dots}${labels}
      <text x="${(W) / 2}" y="${H - 2}" text-anchor="middle" fill="#5f7189" font-size="9.5">Months from notice to proceed</text>
    </svg>`;
  }

  function renderCost() {
    const total = D.costSplit.reduce((a, c) => a + c.pct, 0);
    $("#costBar").innerHTML = D.costSplit.map((c) =>
      `<div style="flex:${c.pct};background:${c.color}" title="${esc(c.label)}: ${c.pct}%">${c.pct >= 10 ? c.pct + "%" : ""}</div>`).join("");
    $("#costList").innerHTML = D.costSplit.map((c) => `
      <div class="cost-row"><i style="background:${c.color}"></i><span>${esc(c.label)}</span><b>${c.pct}%</b></div>`).join("");
    $("#costBar").setAttribute("aria-label", "Cost split of " + total + " percent");
  }

  function renderRoles() {
    $("#roleRows").innerHTML = D.roles.map((r) => `
      <tr><td>${esc(r.group)}</td><td>${esc(r.roles)}</td><td>${esc(r.crew)}</td><td>${esc(r.phase)}</td></tr>`).join("");
  }

  /* ================================================================
     SUPPLY
     ================================================================ */
  function layerCard(l) {
    return `<div class="layer" style="--lc:${l.color}">
      <h4><i></i>${esc(l.layer)}</h4>
      <div class="who">${esc(l.who)}</div>
      <div class="does">${esc(l.does)}</div>
    </div>`;
  }

  function renderSupply() {
    $("#layerGrid").innerHTML = D.supplyChain.slice(0, 6).map(layerCard).join("");
    $("#layerGrid2").innerHTML = D.supplyChain.slice(6).map(layerCard).join("");
  }

  /* ================================================================
     METHOD
     ================================================================ */
  function renderSources() {
    const seen = new Set();
    const all = [];
    C.forEach((c) => c.sources.forEach((s) => {
      if (!seen.has(s.url)) { seen.add(s.url); all.push({ label: s.label, url: s.url }); }
    }));
    (window.STATE_SOURCES || []).forEach((s) => {
      if (!seen.has(s.url)) { seen.add(s.url); all.push({ label: s.name, url: s.url }); }
    });
    ((window.NJ && window.NJ.sources) || []).forEach((s) => {
      if (!seen.has(s.url)) { seen.add(s.url); all.push({ label: s.name, url: s.url }); }
    });
    all.sort((a, b) => a.label.localeCompare(b.label));
    $("#allSources").innerHTML = all.map((s) =>
      `<a href="${esc(s.url)}" target="_blank" rel="noopener" style="margin-bottom:8px;break-inside:avoid">${ICON.link}${esc(s.label)}</a>`).join("");
  }

  /* ================================================================
     EXPORT
     ================================================================ */
  function downloadCsv(filename, cols, rows, msg) {
    const q = (v) => `"${String(v == null ? "" : v).replace(/"/g, '""')}"`;
    const csv = [cols.join(",")].concat(rows.map((r) => cols.map((k) => q(r[k])).join(","))).join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast(msg);
  }

  function exportCsv() {
    if (state.view === "sites") {
      if (state.siteLayer === "njall") {
        const cols = ["id", "name", "company", "city", "county", "mw", "status", "type", "tier", "srcTier", "researchStatus", "deepProject", "builder", "tenantNote", "legalNote", "maintNote", "opsNote", "cx", "lat", "lon", "locPrecision", "confidence", "source"];
        downloadCsv("ai-datacenter-new-jersey-all-facilities.csv", cols, NJ_ALL, `Exported ${NJ_ALL.length} New Jersey facilities as CSV`);
      } else if (state.siteLayer === "nj") {
        const cols = ["name", "city", "mw", "status", "developer", "gc", "power", "cooling", "land", "detail", "confidence", "lat", "lon", "locPrecision"];
        downloadCsv("ai-datacenter-new-jersey-sites.csv", cols, window.NJ.projects, `Exported ${window.NJ.projects.length} New Jersey sites as CSV`);
      } else {
        const cols = ["name", "operator", "city", "state", "country", "mw", "status", "lat", "lon", "locPrecision"];
        downloadCsv("ai-datacenter-sites.csv", cols, US_SITES, `Exported ${US_SITES.length} US sites as CSV`);
      }
      return;
    }
    if (state.view === "states") {
      const cols = ["name", "code", "region", "tier", "twh", "mwEst", "facilities", "projects",
        "operators", "flagships", "gcs", "grid", "incentives", "water", "constraint", "geology", "method"];
      const rows = stateRows().map((s) => Object.assign({}, s, {
        mwEst: estMw(s),
        operators: s.operators.join("; "),
        flagships: s.flagships.join("; "),
        gcs: s.gcs.join("; ")
      }));
      downloadCsv("ai-datacenter-states.csv", cols, rows, `Exported ${rows.length} jurisdictions as CSV`);
      return;
    }
    if (state.view === "nj" && window.NJ) {
      const cols = ["name", "city", "mw", "status", "cost", "land", "developer", "gc", "power", "cooling", "detail", "confidence", "lat", "lon", "locPrecision"];
      downloadCsv("ai-datacenter-new-jersey.csv", cols, window.NJ.projects, `Exported ${window.NJ.projects.length} New Jersey projects as CSV`);
      return;
    }
    const cols = ["name", "operator", "customers", "city", "state", "country", "region", "mw", "inv", "status",
      "start", "online", "acres", "sqft", "buildings", "chips", "gpuCount", "phases", "peak", "total", "months",
      "gc", "land", "foundation", "walls", "mep", "power", "cooling", "compute", "notes", "origin", "anchor", "legal", "cx", "lat", "lon", "locPrecision"];
    downloadCsv("ai-datacenter-atlas.csv", cols, C, `Exported ${C.length} campuses as CSV`);
  }

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  $("#exportBtn").addEventListener("click", exportCsv);

  /* ================================================================
     BOOT
     ================================================================ */
  function boot() {
    renderKpis();
    renderOpBars();
    renderStatus();
    renderTimeline();
    renderWorkloadBars();
    renderRegionBars();
    renderScatter();
    renderPhaseStrip();
    regionChips();
    renderTable();
    renderStateStats();
    renderStateMap();
    renderStateTop();
    renderStatePipeline();
    renderStateTierMix();
    renderStateTable();
    renderSites();
    renderNj();
    renderGantt();
    renderRamp();
    renderCost();
    renderRoles();
    renderSupply();
    renderSources();

    $("#sideGw").textContent = (totals.mw / 1000).toFixed(1) + " GW";
    $("#sideCount").textContent = C.length;
    $("#sideCountries").textContent = totals.countries;

    const hash = (location.hash || "").replace("#", "");
    setView(VIEWS[hash] ? hash : "overview", false);
  }

  boot();
})();
