/**
 * EconLab Micro — Numerical & Formatting Utilities
 */

export const EPS = 1e-9;

export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

export function fmt(val, digits = 2) {
  if (!Number.isFinite(val)) return '—';
  const cleaned = Math.abs(val) < 1e-10 ? 0 : val;
  return cleaned.toFixed(digits);
}

export function fmtSigned(val, digits = 2) {
  if (!Number.isFinite(val)) return '—';
  const cleaned = Math.abs(val) < 1e-10 ? 0 : val;
  const sign = cleaned > 0 ? '+' : '';
  return `${sign}${cleaned.toFixed(digits)}`;
}

/**
 * High-precision composite Simpson's rule for definite integrals.
 * Uses n subintervals (must be even).
 */
export function integrateSimpson(fn, a, b, n = 200) {
  if (Math.abs(b - a) < EPS) return 0;
  const steps = n % 2 === 0 ? n : n + 1;
  const h = (b - a) / steps;
  let sum = fn(a) + fn(b);
  for (let i = 1; i < steps; i += 1) {
    const x = a + i * h;
    sum += (i % 2 === 0 ? 2 : 4) * fn(x);
  }
  return (h / 3) * sum;
}

/**
 * Checks if two numbers are approximately equal within absolute + relative tolerance.
 */
export function approxEqual(actual, expected, relTol = 0.02, absTol = 0.02) {
  if (!Number.isFinite(actual) || !Number.isFinite(expected)) return false;
  const diff = Math.abs(actual - expected);
  return diff <= Math.max(absTol, relTol * Math.abs(expected));
}

export function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
