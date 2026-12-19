/**
 * EconLab Micro — Revealed Preference Verification Engine (WARP, SARP, GARP & Afriat CCEI)
 *
 * Course notation:
 * - Expenditure matrix: E[s][t] = p^s · x^t
 * - Directly Revealed Preferred (R^D): p^s · x^s >= p^s · x^t
 * - Strictly Directly Revealed Preferred (P^D): p^s · x^s > p^s · x^t
 * - Indirectly Revealed Preferred (R): transitive closure of R^D (Floyd-Warshall)
 * - Afriat Critical Cost Efficiency Index (CCEI): max e in [0, 1] s.t. GARP(e) holds
 */

import { EPS } from './utils.js';

export const REVEALED_PREF_PRESETS = [
  {
    id: 'consistent',
    name: 'Consistente (Racionalizable)',
    description: 'Tres observaciones compatibles con maximización de utilidad estrictamente convexa.',
    observations: [
      { p1: 2, p2: 1, x1: 3, x2: 6 },
      { p1: 1, p2: 2, x1: 6, x2: 3 },
      { p1: 1, p2: 1, x1: 5, x2: 5 },
    ],
  },
  {
    id: 'warp-violation',
    name: 'Violación directa de WARP',
    description: 'Dos canastas distintas donde cada una era estrictamente asequible cuando se eligió la otra.',
    observations: [
      { p1: 2, p2: 1, x1: 4, x2: 2 },
      { p1: 1, p2: 2, x1: 2, x2: 4 },
    ],
  },
  {
    id: 'three-obs-cycle',
    name: 'Ciclo en 3 observaciones (CCEI < 1)',
    description: 'Tres decisiones con inconsistencia transitiva (en n = 2 bienes, WARP y GARP coinciden para desigualdades estrictas).',
    observations: [
      { p1: 3, p2: 1, x1: 4, x2: 2 },
      { p1: 1, p2: 3, x1: 2, x2: 4 },
      { p1: 2, p2: 2, x1: 3.5, x2: 2.5 },
    ],
  },
  {
    id: 'garp-ok-sarp-fail',
    name: 'Cumple GARP, viola SARP (Indiferencia)',
    description: 'Dos canastas distintas sobre el mismo costo (p⁰·x⁰ = p⁰·x¹ y p¹·x¹ = p¹·x⁰): racionalizable por sustitutos perfectos.',
    observations: [
      { p1: 1, p2: 1, x1: 4, x2: 2 },
      { p1: 1, p2: 1, x1: 2, x2: 4 },
    ],
  },
  {
    id: 'andreoni-miller',
    name: 'Estilo Andreoni & Miller (CCEI ≈ 0.87)',
    description: 'Conjunto inspirado en el experimento de altruismo con violación moderada de GARP (CCEI < 0.95).',
    observations: [
      { p1: 2, p2: 1, x1: 24, x2: 12 },
      { p1: 1, p2: 2, x1: 16, x2: 20 },
      { p1: 1, p2: 1, x1: 20, x2: 20 },
    ],
  },
];

function bundlesDistinct(a, b, tol = 1e-7) {
  return Math.hypot(a.x1 - b.x1, a.x2 - b.x2) > tol;
}

/**
 * Evaluate GARP(e) for efficiency level e in (0, 1].
 */
export function checkGarpAtEfficiency(E, e, tol = 1e-9) {
  const n = E.length;
  const RD = Array.from({ length: n }, () => Array(n).fill(false));
  const PD = Array.from({ length: n }, () => Array(n).fill(false));
  const R = Array.from({ length: n }, () => Array(n).fill(false));

  for (let s = 0; s < n; s += 1) {
    for (let t = 0; t < n; t += 1) {
      if (s === t) {
        RD[s][t] = true;
        R[s][t] = true;
      } else {
        const effBudget = e * E[s][s];
        if (effBudget >= E[s][t] - tol) {
          RD[s][t] = true;
          R[s][t] = true;
        }
        if (effBudget > E[s][t] + tol) {
          PD[s][t] = true;
        }
      }
    }
  }

  // Floyd-Warshall transitive closure
  for (let k = 0; k < n; k += 1) {
    for (let i = 0; i < n; i += 1) {
      if (!R[i][k]) continue;
      for (let j = 0; j < n; j += 1) {
        if (R[k][j]) R[i][j] = true;
      }
    }
  }

  for (let s = 0; s < n; s += 1) {
    for (let t = 0; t < n; t += 1) {
      if (s !== t && R[s][t] && PD[t][s]) {
        return false;
      }
    }
  }
  return true;
}

/**
 * Compute Afriat's Critical Cost Efficiency Index (CCEI) via binary search.
 */
export function computeCCEI(E) {
  if (checkGarpAtEfficiency(E, 1.0)) return 1.0;
  let lo = 0.0;
  let hi = 1.0;
  for (let iter = 0; iter < 45; iter += 1) {
    const mid = 0.5 * (lo + hi);
    if (checkGarpAtEfficiency(E, mid)) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return lo;
}

/**
 * Full revealed-preference analysis: expenditure matrix, R^D, P^D, R,
 * WARP, SARP, GARP diagnostics with explicit violating cycles, and CCEI.
 */
export function analyzeRevealedPreferences(observations, tol = 1e-9) {
  const n = observations.length;
  const E = Array.from({ length: n }, (_, s) =>
    Array.from({ length: n }, (_, t) => observations[s].p1 * observations[t].x1 + observations[s].p2 * observations[t].x2)
  );

  const RD = Array.from({ length: n }, () => Array(n).fill(false));
  const PD = Array.from({ length: n }, () => Array(n).fill(false));
  const R = Array.from({ length: n }, () => Array(n).fill(false));
  const nextHop = Array.from({ length: n }, () => Array(n).fill(-1));

  for (let s = 0; s < n; s += 1) {
    for (let t = 0; t < n; t += 1) {
      if (s === t) {
        RD[s][t] = true;
        R[s][t] = true;
        nextHop[s][t] = t;
      } else {
        if (E[s][s] >= E[s][t] - tol) {
          RD[s][t] = true;
          R[s][t] = true;
          nextHop[s][t] = t;
        }
        if (E[s][s] > E[s][t] + tol) {
          PD[s][t] = true;
        }
      }
    }
  }

  // Floyd-Warshall with path reconstruction
  for (let k = 0; k < n; k += 1) {
    for (let i = 0; i < n; i += 1) {
      if (!R[i][k]) continue;
      for (let j = 0; j < n; j += 1) {
        if (R[k][j] && !R[i][j]) {
          R[i][j] = true;
          nextHop[i][j] = nextHop[i][k];
        }
      }
    }
  }

  function reconstructPath(from, to) {
    if (!R[from][to]) return [];
    const path = [from];
    let cur = from;
    let guard = 0;
    while (cur !== to && guard <= n) {
      cur = nextHop[cur][to];
      if (cur === -1) break;
      path.push(cur);
      guard += 1;
    }
    return path;
  }

  const warpViolations = [];
  const sarpViolations = [];
  const garpViolations = [];

  for (let s = 0; s < n; s += 1) {
    for (let t = s + 1; t < n; t += 1) {
      const distinct = bundlesDistinct(observations[s], observations[t]);
      if (distinct && RD[s][t] && RD[t][s]) {
        warpViolations.push({ s, t, strictBoth: PD[s][t] && PD[t][s] });
      }
    }
  }

  const seenSarp = new Set();
  const seenGarp = new Set();

  for (let s = 0; s < n; s += 1) {
    for (let t = 0; t < n; t += 1) {
      if (s === t) continue;
      if (bundlesDistinct(observations[s], observations[t]) && R[s][t] && RD[t][s]) {
        const key = s < t ? `${s}-${t}` : `${t}-${s}`;
        if (!seenSarp.has(key)) {
          seenSarp.add(key);
          sarpViolations.push({
            s,
            t,
            cycle: [...reconstructPath(s, t), s],
          });
        }
      }
      if (R[s][t] && PD[t][s]) {
        const key = `${s}-${t}`;
        if (!seenGarp.has(key)) {
          seenGarp.add(key);
          garpViolations.push({
            s,
            t,
            cycle: [...reconstructPath(s, t), s],
          });
        }
      }
    }
  }

  const satisfiesWARP = warpViolations.length === 0;
  const satisfiesSARP = sarpViolations.length === 0;
  const satisfiesGARP = garpViolations.length === 0;
  const ccei = satisfiesGARP ? 1.0 : computeCCEI(E);

  return {
    E,
    RD,
    PD,
    R,
    satisfiesWARP,
    satisfiesSARP,
    satisfiesGARP,
    warpViolations,
    sarpViolations,
    garpViolations,
    ccei,
    tol: EPS,
  };
}
