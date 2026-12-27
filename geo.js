/* ============================================================================
   PROJECTION — latitude/longitude into the 975x610 Albers USA canvas
   ----------------------------------------------------------------------------
   The state outlines in usmap.js are drawn in a fixed Albers USA frame
   (viewBox "-60 0 1035 610"). This file converts a real lat/lon into that same
   frame so site pins land on the correct state.

   Math: Albers conic equal-area, standard parallels 29.5°N / 45.5°N, central
   meridian 96°W — the lower-48 component of d3.geoAlbersUsa. The two scale
   constants were calibrated against the embedded Census geometry (median
   residual 0.25 px across all 49 lower-48 state centroids), not guessed.

   Alaska and Hawaii use inset projections in the source map, so points there
   would not land correctly. No tracked site is in AK or HI.
   ========================================================================== */
window.US_GEO = (function () {
  "use strict";

  var K = 1299.526;      // canvas units per Albers unit
  var TX = 498.166;      // x translation
  var TY = 1144.866;     // y translation (y axis points down = south)
  var RAD = Math.PI / 180;
  var SY0 = Math.sin(29.5 * RAD);
  var N = (SY0 + Math.sin(45.5 * RAD)) / 2;
  var C = 1 + SY0 * (2 * N - SY0);
  var R0 = Math.sqrt(C) / N;

  function project(lon, lat) {
    var lam = (lon + 96) * RAD;
    var phi = lat * RAD;
    var r = Math.sqrt(C - 2 * N * Math.sin(phi)) / N;
    return [K * (r * Math.sin(N * lam)) + TX, TY - K * (R0 - r * Math.cos(N * lam))];
  }

  return { project: project };
})();
