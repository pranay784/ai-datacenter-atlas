# AI Data Center Atlas

Dependency-free interactive dashboard: who builds major AI data centers and how,
a 51-jurisdiction US state layer, a New Jersey dossier, and a site map plotted
at real coordinates — including all 110 tracked New Jersey facilities.

## Run

Serve the folder statically (no build step), e.g.:

```
python -m http.server 8765 --bind 127.0.0.1
```

Then open `index.html`.

## Files

- `index.html`, `styles.css`, `app.js` — UI and rendering
- `data.js` — 33 curated AI/hyperscale campuses (with lat/lon + precision)
- `states.js` — all 50 states + DC
- `nj.js` — New Jersey dossier (10 named projects)
- `njfacilities.js` — full NJ facility register (110, source: dcmap.us, 27 Dec 2026)
- `usmap.js`, `geo.js` — Albers USA state geometry + calibrated lat/lon projection
- `TASKS.md` — NJ register task list and verification notes

Data cut: November–December 2026. Every layer carries a confidence/precision label.
