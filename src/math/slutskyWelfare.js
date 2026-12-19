/**
 * EconLab Micro — Slutsky Decomposition, Elasticities & Welfare Measures Engine
 *
 * Unified welfare sign convention (approved Option 1):
 *   VC = m - e(p^1, u0)       (> 0 when price falls / welfare improves)
 *   VE = e(p^0, u1) - m       (> 0 when price falls / welfare improves)
 *   ΔEC = -∫_{p1^0}^{p1^1} x1^M(p1, p2, m) dp1
 *
 * Also computes Laspeyres (Q_L) and Paasche (Q_P) quantity bounds verifying:
 *   Q_L (level) = p^0·(x^C - x^A) >= VE    and    Q_P (level) = p^1·(x^C - x^A) <= VC
 *   Q_L (ratio) = (p^0·x^C)/m     >= e(p^0,u1)/m  and  Q_P (ratio) = m/(p^1·x^A) <= m/e(p^1,u0)
 */

import { solveUMP, solveEMP } from './consumer.js';
import { integrateSimpson, EPS } from './utils.js';

export function analyzePriceChange({ family, p1Old, p1New, p2, m, params = {} }) {
  const A = solveUMP(family, p1Old, p2, m, params);
  const C = solveUMP(family, p1New, p2, m, params);

  // Hicks decomposition: hold utility at u0 = A.u under new prices
  const hicksEMP = solveEMP(family, p1New, p2, A.u, params);
  const B_hicks = { x1: hicksEMP.h1, x2: hicksEMP.h2, mComp: hicksEMP.e };

  // Slutsky decomposition: hold purchasing power to afford bundle A at new prices
  const mSlutsky = p1New * A.x1 + p2 * A.x2;
  const slutskyUMP = solveUMP(family, p1New, p2, mSlutsky, params);
  const B_slutsky = { x1: slutskyUMP.x1, x2: slutskyUMP.x2, mComp: mSlutsky };

  const totalEffectX1 = C.x1 - A.x1;

  const hicks = {
    B: B_hicks,
    esX1: B_hicks.x1 - A.x1,
    eiX1: C.x1 - B_hicks.x1,
    esX2: B_hicks.x2 - A.x2,
    eiX2: C.x2 - B_hicks.x2,
  };

  const slutsky = {
    B: B_slutsky,
    esX1: B_slutsky.x1 - A.x1,
    eiX1: C.x1 - B_slutsky.x1,
    esX2: B_slutsky.x2 - A.x2,
    eiX2: C.x2 - B_slutsky.x2,
  };

  // Exact welfare measures (Option 1 unified sign convention: positive = welfare gain)
  const eNewAtU0 = hicksEMP.e; // e(p^1, u0)
  const eOldAtU1 = solveEMP(family, p1Old, p2, C.u, params).e; // e(p^0, u1)

  const VC = m - eNewAtU0;
  const VE = eOldAtU1 - m;
  const deltaEC = -integrateSimpson(
    (p) => solveUMP(family, p, p2, m, params).x1,
    p1Old,
    p1New,
    200
  );

  // Laspeyres & Paasche bounds (level & ratio forms)
  const L_cost = p1Old * C.x1 + p2 * C.x2; // p^0 · x^C >= e(p^0, u1)
  const P_cost = p1New * A.x1 + p2 * A.x2; // p^1 · x^A >= e(p^1, u0)

  const Q_L_ratio = L_cost / m;
  const Q_P_ratio = m / P_cost;
  const VE_ratio = eOldAtU1 / m;
  const VC_ratio = m / eNewAtU0;

  const Q_L_level = L_cost - m; // p^0 · (x^C - x^A) >= VE
  const Q_P_level = m - P_cost; // p^1 · (x^C - x^A) <= VC

  // Local Slutsky derivatives and elasticities at initial equilibrium (p1Old, p2, m)
  const dp = Math.max(1e-4, p1Old * 1e-4);
  const dm = Math.max(1e-4, m * 1e-4);

  const dx1dp1 =
    (solveUMP(family, p1Old + dp, p2, m, params).x1 -
      solveUMP(family, Math.max(EPS, p1Old - dp), p2, m, params).x1) /
    (p1Old + dp - Math.max(EPS, p1Old - dp));

  const dh1dp1 =
    (solveEMP(family, p1Old + dp, p2, A.u, params).h1 -
      solveEMP(family, Math.max(EPS, p1Old - dp), p2, A.u, params).h1) /
    (p1Old + dp - Math.max(EPS, p1Old - dp));

  const dx1dm =
    (solveUMP(family, p1Old, p2, m + dm, params).x1 -
      solveUMP(family, p1Old, p2, Math.max(EPS, m - dm), params).x1) /
    (m + dm - Math.max(EPS, m - dm));

  const epsX1P1 = A.x1 > EPS ? dx1dp1 * (p1Old / A.x1) : 0;
  const epsH1P1 = A.x1 > EPS ? dh1dp1 * (p1Old / A.x1) : 0;
  const epsX1M = A.x1 > EPS ? dx1dm * (m / A.x1) : 0;

  return {
    A,
    C,
    totalEffectX1,
    hicks,
    slutsky,
    welfare: {
      VC,
      VE,
      deltaEC,
      eNewAtU0,
      eOldAtU1,
      Q_L_ratio,
      Q_P_ratio,
      VE_ratio,
      VC_ratio,
      Q_L_level,
      Q_P_level,
    },
    localSlutsky: {
      dx1dp1,
      dh1dp1,
      dx1dm,
      incomeTerm: -dx1dm * A.x1,
      epsX1P1,
      epsH1P1,
      epsX1M,
      s1: A.s1,
    },
  };
}
