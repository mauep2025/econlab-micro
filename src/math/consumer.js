/**
 * EconLab Micro — Exact Consumer Optimization & Duality Engine
 * Covers Cobb-Douglas, CES (with smooth rho -> 0 limit), Perfect Substitutes,
 * Perfect Complements (Leontief), and Quasilinear utilities (including Kuhn-Tucker corners).
 *
 * Course notation:
 * - Goods: x = (x1, x2), Prices: p = (p1, p2), Monetary income: m
 * - CES: u(x1, x2) = (alpha * x1^rho + (1 - alpha) * x2^rho)^(1 / rho), sigma = 1 / (1 - rho)
 * - TMS = UMg_x1 / UMg_x2
 */

import { EPS } from './utils.js';

export const UTILITY_FAMILIES = [
  {
    id: 'cobb-douglas',
    name: 'Cobb-Douglas',
    formulaTex: 'u(x_1, x_2) = x_1^{\\alpha} x_2^{1-\\alpha}',
    supportsSlutsky: true,
  },
  {
    id: 'ces',
    name: 'CES (Elasticidad Constante)',
    formulaTex: 'u(x_1, x_2) = \\left(\\alpha x_1^{\\rho} + (1-\\alpha) x_2^{\\rho}\\right)^{1/\\rho}',
    supportsSlutsky: true,
  },
  {
    id: 'perfect-substitutes',
    name: 'Sustitutos Perfectos',
    formulaTex: 'u(x_1, x_2) = \\alpha x_1 + (1-\\alpha) x_2',
    supportsSlutsky: false,
  },
  {
    id: 'leontief',
    name: 'Complementos Perfectos (Leontief)',
    formulaTex: 'u(x_1, x_2) = \\min\\{\\alpha x_1,\\; \\beta x_2\\}',
    supportsSlutsky: true,
  },
  {
    id: 'quasilinear',
    name: 'Cuasilineal',
    formulaTex: 'u(x_1, x_2) = \\alpha \\sqrt{x_1} + x_2',
    supportsSlutsky: true,
  },
];

function isCesCobbLimit(rho) {
  return Math.abs(rho) < 1e-4;
}

/**
 * Evaluate utility u(x1, x2)
 */
export function evaluateUtility(family, x1, x2, params = {}) {
  const a = params.alpha ?? 0.5;
  const b = params.beta ?? (family === 'leontief' ? 1 : 1 - a);
  const rho = params.rho ?? -0.5;

  const q1 = Math.max(0, x1);
  const q2 = Math.max(0, x2);

  switch (family) {
    case 'cobb-douglas': {
      const exp1 = a;
      const exp2 = params.beta !== undefined ? params.beta : 1 - a;
      if (q1 <= 0 || q2 <= 0) return 0;
      return Math.pow(q1, exp1) * Math.pow(q2, exp2);
    }

    case 'ces': {
      if (isCesCobbLimit(rho)) {
        if (q1 <= 0 || q2 <= 0) return 0;
        return Math.pow(q1, a) * Math.pow(q2, 1 - a);
      }
      if (rho < 0 && (q1 <= 0 || q2 <= 0)) return 0;
      if (q1 <= 0 && q2 <= 0) return 0;
      if (rho > 0) {
        const M = Math.max(q1, q2);
        const inside = a * Math.pow(q1 / M, rho) + (1 - a) * Math.pow(q2 / M, rho);
        return M * Math.pow(inside, 1 / rho);
      }
      // rho < 0, both positive: scale by min(q1, q2) to avoid overflow
      const mVal = Math.min(q1, q2);
      const inside = a * Math.pow(q1 / mVal, rho) + (1 - a) * Math.pow(q2 / mVal, rho);
      return mVal * Math.pow(inside, 1 / rho);
    }

    case 'perfect-substitutes':
      return a * q1 + (1 - a) * q2;

    case 'leontief':
      return Math.min(a * q1, b * q2);

    case 'quasilinear':
      return a * Math.sqrt(q1) + q2;

    default:
      return 0;
  }
}

/**
 * Evaluate Marginal Rate of Substitution TMS = UMg_x1 / UMg_x2
 */
export function evaluateTMS(family, x1, x2, params = {}) {
  const a = params.alpha ?? 0.5;
  const rho = params.rho ?? -0.5;

  switch (family) {
    case 'cobb-douglas': {
      const exp2 = params.beta !== undefined ? params.beta : 1 - a;
      if (x1 <= EPS) return Infinity;
      return (a * x2) / (exp2 * x1);
    }

    case 'ces': {
      if (x1 <= EPS) return Infinity;
      if (x2 <= EPS) return 0;
      return (a / (1 - a)) * Math.pow(x2 / x1, 1 - rho);
    }

    case 'perfect-substitutes':
      return a / (1 - a);

    case 'leontief':
      return NaN; // Undefined at the kink

    case 'quasilinear':
      if (x1 <= EPS) return Infinity;
      return a / (2 * Math.sqrt(x1));

    default:
      return NaN;
  }
}

/**
 * Solve Marshallian Utility Maximization Problem (UMP):
 * max u(x1, x2) s.t. p1*x1 + p2*x2 <= m, x1 >= 0, x2 >= 0
 */
export function solveUMP(family, p1, p2, m, params = {}) {
  const a = params.alpha ?? 0.5;
  const b = params.beta ?? (family === 'leontief' ? 1 : 1 - a);
  const rho = params.rho ?? -0.5;

  let x1 = 0;
  let x2 = 0;
  let solutionType = 'interior';
  let note = 'Solución interior: tangencia TMS = p₁ / p₂.';

  switch (family) {
    case 'cobb-douglas': {
      const exp1 = a;
      const exp2 = params.beta !== undefined ? params.beta : 1 - a;
      const s1 = exp1 / (exp1 + exp2);
      const s2 = exp2 / (exp1 + exp2);
      x1 = (s1 * m) / p1;
      x2 = (s2 * m) / p2;
      break;
    }

    case 'ces': {
      const sigma = 1 / (1 - rho);
      if (isCesCobbLimit(rho)) {
        x1 = (a * m) / p1;
        x2 = ((1 - a) * m) / p2;
        note = 'Límite ρ → 0 (σ = 1): converge exactamente a Cobb-Douglas.';
      } else {
        // Stable log-space ratio K = (p2 * x2) / (p1 * x1)
        const logK = sigma * Math.log((1 - a) / a) + (sigma - 1) * Math.log(p1 / p2);
        if (logK > 60) {
          x1 = 0;
          x2 = m / p2;
          solutionType = 'corner-x2';
          note = 'Sustituibilidad muy alta: concentración práctica en el bien 2.';
        } else if (logK < -60) {
          x1 = m / p1;
          x2 = 0;
          solutionType = 'corner-x1';
          note = 'Sustituibilidad muy alta: concentración práctica en el bien 1.';
        } else {
          const K = Math.exp(logK);
          x1 = m / (p1 * (1 + K));
          x2 = (m * K) / (p2 * (1 + K));
          note = `Solución interior CES con elasticidad de sustitución σ = ${sigma.toFixed(2)}.`;
        }
      }
      break;
    }

    case 'perfect-substitutes': {
      const bang1 = a / p1;
      const bang2 = (1 - a) / p2;
      if (Math.abs(bang1 - bang2) < 1e-7) {
        x1 = m / (2 * p1);
        x2 = m / (2 * p2);
        solutionType = 'multiple';
        note = 'TMS = p₁ / p₂: toda la recta presupuestaria es óptima (múltiples soluciones).';
      } else if (bang1 > bang2) {
        x1 = m / p1;
        x2 = 0;
        solutionType = 'corner-x1';
        note = 'Solución de esquina (Kuhn-Tucker): TMS > p₁ / p₂ ⇒ todo el ingreso se destina a x₁.';
      } else {
        x1 = 0;
        x2 = m / p2;
        solutionType = 'corner-x2';
        note = 'Solución de esquina (Kuhn-Tucker): TMS < p₁ / p₂ ⇒ todo el ingreso se destina a x₂.';
      }
      break;
    }

    case 'leontief': {
      const denom = b * p1 + a * p2;
      x1 = (b * m) / denom;
      x2 = (a * m) / denom;
      solutionType = 'kink';
      note = 'Óptimo en el vértice de proporción fija α x₁ = β x₂ (TMS indefinida en el vértice).';
      break;
    }

    case 'quasilinear': {
      const x1Int = Math.pow((a * p2) / (2 * p1), 2);
      if (p1 * x1Int <= m + EPS) {
        x1 = x1Int;
        x2 = Math.max(0, (m - p1 * x1) / p2);
        solutionType = 'interior';
        note = 'Solución interior cuasilineal: x₁ no depende del ingreso m (efecto ingreso nulo en x₁).';
      } else {
        x1 = m / p1;
        x2 = 0;
        solutionType = 'corner-x1';
        note = 'Solución de esquina (Kuhn-Tucker): el ingreso no alcanza para el óptimo interior (x₂* = 0).';
      }
      break;
    }

    default:
      break;
  }

  const u = evaluateUtility(family, x1, x2, params);
  const tms = evaluateTMS(family, x1, x2, params);
  const s1 = m > EPS ? (p1 * x1) / m : 0;
  const s2 = m > EPS ? (p2 * x2) / m : 0;

  return {
    x1,
    x2,
    u,
    tms,
    priceRatio: p1 / p2,
    s1,
    s2,
    solutionType,
    note,
  };
}

/**
 * Solve Expenditure Minimization Problem (EMP):
 * min p1*h1 + p2*h2 s.t. u(h1, h2) >= targetU, h1 >= 0, h2 >= 0
 */
export function solveEMP(family, p1, p2, targetU, params = {}) {
  const a = params.alpha ?? 0.5;
  const b = params.beta ?? (family === 'leontief' ? 1 : 1 - a);
  const rho = params.rho ?? -0.5;
  const u0 = Math.max(0, targetU);

  if (u0 <= EPS) {
    return { h1: 0, h2: 0, e: 0 };
  }

  switch (family) {
    case 'cobb-douglas': {
      const exp1 = a;
      const exp2 = params.beta !== undefined ? params.beta : 1 - a;
      const sum = exp1 + exp2;
      const s1 = exp1 / sum;
      const s2 = exp2 / sum;
      const e = Math.pow(u0, 1 / sum) * Math.pow(p1 / s1, s1) * Math.pow(p2 / s2, s2);
      return {
        h1: (s1 * e) / p1,
        h2: (s2 * e) / p2,
        e,
      };
    }

    case 'ces': {
      if (isCesCobbLimit(rho)) {
        const e = u0 * Math.pow(p1 / a, a) * Math.pow(p2 / (1 - a), 1 - a);
        return { h1: (a * e) / p1, h2: ((1 - a) * e) / p2, e };
      }
      const sigma = 1 / (1 - rho);
      const A1 = sigma * Math.log(a) + (1 - sigma) * Math.log(p1);
      const A2 = sigma * Math.log(1 - a) + (1 - sigma) * Math.log(p2);
      const M = Math.max(A1, A2);
      const logP = (M + Math.log(Math.exp(A1 - M) + Math.exp(A2 - M))) / (1 - sigma);
      const e = u0 * Math.exp(logP);
      // By homotheticity, h(p, u) = x^M(p, e(p, u))
      const opt = solveUMP('ces', p1, p2, e, params);
      return { h1: opt.x1, h2: opt.x2, e };
    }

    case 'perfect-substitutes': {
      const cost1 = p1 / a;
      const cost2 = p2 / (1 - a);
      if (cost1 <= cost2) {
        return { h1: u0 / a, h2: 0, e: u0 * cost1 };
      }
      return { h1: 0, h2: u0 / (1 - a), e: u0 * cost2 };
    }

    case 'leontief': {
      const h1 = u0 / a;
      const h2 = u0 / b;
      return { h1, h2, e: p1 * h1 + p2 * h2 };
    }

    case 'quasilinear': {
      const uCrit = (a * a * p2) / (2 * p1);
      if (u0 >= uCrit) {
        const h1 = Math.pow((a * p2) / (2 * p1), 2);
        const h2 = u0 - uCrit;
        const e = p1 * h1 + p2 * h2;
        return { h1, h2, e };
      }
      const h1 = Math.pow(u0 / a, 2);
      return { h1, h2: 0, e: p1 * h1 };
    }

    default:
      return { h1: 0, h2: 0, e: 0 };
  }
}

/**
 * Sample an indifference curve u(x1, x2) = targetU inside [0, xMax] x [0, yMax].
 * Returns array of [x1, x2] points ready for svgChart.addPath().
 */
export function sampleIndifferenceCurve(family, targetU, params, xMax, yMax, samples = 220) {
  const a = params.alpha ?? 0.5;
  const b = params.beta ?? (family === 'leontief' ? 1 : 1 - a);
  const rho = params.rho ?? -0.5;
  const u = Math.max(0, targetU);

  if (u <= EPS) return [];

  if (family === 'leontief') {
    const xKink = u / a;
    const yKink = u / b;
    return [
      [xKink, Math.max(yMax * 1.15, yKink)],
      [xKink, yKink],
      [Math.max(xMax * 1.15, xKink), yKink],
    ];
  }

  if (family === 'perfect-substitutes') {
    const xInt = u / a;
    const yInt = u / (1 - a);
    return [
      [0, yInt],
      [xInt, 0],
    ];
  }

  const pts = [];
  const xMinPlot = xMax * 0.002;

  for (let i = 0; i <= samples; i += 1) {
    const x1 = xMinPlot + (i / samples) * (xMax * 1.08 - xMinPlot);
    let x2 = NaN;

    if (family === 'cobb-douglas' || (family === 'ces' && isCesCobbLimit(rho))) {
      const exp1 = a;
      const exp2 = family === 'cobb-douglas' && params.beta !== undefined ? params.beta : 1 - a;
      x2 = Math.pow(u / Math.pow(x1, exp1), 1 / exp2);
    } else if (family === 'ces') {
      if (rho > 0) {
        const rhs = Math.pow(u, rho) - a * Math.pow(x1, rho);
        if (rhs >= 0) {
          x2 = Math.pow(rhs / (1 - a), 1 / rho);
        }
      } else {
        // rho < 0: asymptote at x1 = u * a^(-1/rho)
        const asym = u * Math.pow(a, -1 / rho);
        if (x1 > asym * 1.002) {
          const ratio = Math.pow(x1 / u, rho); // < 1/a
          const rhs = (1 - a * ratio) / (1 - a);
          if (rhs > 0) {
            x2 = u * Math.pow(rhs, 1 / rho);
          }
        }
      }
    } else if (family === 'quasilinear') {
      x2 = u - a * Math.sqrt(x1);
      if (x2 < -yMax * 0.1) x2 = NaN;
    }

    if (Number.isFinite(x2) && x2 >= -0.05 * yMax && x2 <= yMax * 1.35) {
      pts.push([x1, Math.max(0, x2)]);
    } else if (pts.length > 0 && pts[pts.length - 1] !== null) {
      pts.push(null);
    }
  }

  // For positive rho CES or quasilinear, include exact y-intercept and x-intercept
  if (family === 'ces' && rho > 0 && !isCesCobbLimit(rho)) {
    const y0 = u * Math.pow(1 - a, -1 / rho);
    const x0 = u * Math.pow(a, -1 / rho);
    if (y0 <= yMax * 1.35) pts.unshift([0, y0]);
    if (x0 <= xMax * 1.1) pts.push([x0, 0]);
  } else if (family === 'quasilinear') {
    if (u <= yMax * 1.35) pts.unshift([0, u]);
    const x0 = Math.pow(u / a, 2);
    if (x0 <= xMax * 1.1) pts.push([x0, 0]);
  }

  return pts;
}
