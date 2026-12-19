/**
 * EconLab Micro — Algorithmic Numerical Exercise Generators
 * Produces unlimited mathematically verified graduate exercises with step-by-step LaTeX solutions.
 */

import { solveUMP, solveEMP } from '../math/consumer.js';
import { analyzePriceChange } from '../math/slutskyWelfare.js';
import { analyzeRevealedPreferences } from '../math/revealedPref.js';
import { fmt, randomChoice } from '../math/utils.js';

function genCobbDouglas() {
  const alpha = randomChoice([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
  const beta = Number((1 - alpha).toFixed(2));
  const p1 = randomChoice([2, 4, 5, 8, 10]);
  const p2 = randomChoice([2, 4, 5, 10]);
  const m = randomChoice([80, 100, 120, 160, 200]);

  const askExpenditure = Math.random() < 0.35;
  const opt = solveUMP('cobb-douglas', p1, p2, m, { alpha, beta });

  if (!askExpenditure) {
    const targetGood = Math.random() < 0.5 ? 1 : 2;
    const answer = targetGood === 1 ? opt.x1 : opt.x2;
    const expNum = targetGood === 1 ? alpha : beta;
    const priceNum = targetGood === 1 ? p1 : p2;

    return {
      id: `alg-cd-${Date.now()}`,
      topicId: 'cobb-douglas-ces',
      difficulty: 'Algorítmico',
      type: 'numeric',
      prompt: `Considere la función de utilidad Cobb-Douglas $u(x_1, x_2) = x_1^{${alpha}} x_2^{${beta}}$ con precios $p_1 = ${p1}$, $p_2 = ${p2}$ e ingreso $m = ${m}$. Calcule la demanda marshalliana óptima $x_${targetGood}^M(p, m)$.`,
      answer,
      unit: `unidades de x_${targetGood}`,
      steps: [
        `Dado que $\\alpha + \\beta = ${alpha} + ${beta} = 1$, la participación óptima del gasto en el bien $${targetGood}$ es constante e igual a $S_${targetGood} = ${expNum}$.`,
        `De la condición de tangencia $\\text{TMS} = \\frac{${alpha} x_2}{${beta} x_1} = \\frac{p_1}{p_2}$ y la restricción presupuestaria $p_1 x_1 + p_2 x_2 = m$, obtenemos $x_${targetGood}^M = \\frac{${expNum} \\cdot m}{p_${targetGood}}$.`,
        `Sustituyendo los valores numéricos: $x_${targetGood}^M = \\frac{${expNum} \\times ${m}}{${priceNum}} = \\mathbf{${fmt(answer, 2)}}$.`,
      ],
    };
  }

  // Ask Hicksian demand h1(p, u0) given a clean target utility u0
  const u0 = randomChoice([10, 20, 25]);
  const emp = solveEMP('cobb-douglas', p1, p2, u0, { alpha, beta });
  return {
    id: `alg-cd-emp-${Date.now()}`,
    topicId: 'demandas',
    difficulty: 'Algorítmico',
    type: 'numeric',
    prompt: `Para $u(x_1, x_2) = x_1^{${alpha}} x_2^{${beta}}$, precios $p_1 = ${p1}$, $p_2 = ${p2}$ y nivel objetivo de utilidad $u_0 = ${u0}$, calcule el gasto mínimo $e(p, u_0)$.`,
    answer: emp.e,
    unit: 'unidades monetarias',
    steps: [
      `La función de gasto de una Cobb-Douglas con $\\alpha + \\beta = 1$ es $e(p, u_0) = u_0 \\left(\\frac{p_1}{\\alpha}\\right)^\\alpha \\left(\\frac{p_2}{\\beta}\\right)^\\beta$.`,
      `Evaluando: $e(${p1}, ${p2}, ${u0}) = ${u0} \\left(\\frac{${p1}}{${alpha}}\\right)^{${alpha}} \\left(\\frac{${p2}}{${beta}}\\right)^{${beta}}$.`,
      `El resultado exacto es $e(p, u_0) = \\mathbf{${fmt(emp.e, 2)}}$ (con $h_1 = ${fmt(emp.h1, 2)},\\; h_2 = ${fmt(emp.h2, 2)}$).`,
    ],
  };
}

function genCesOptimum() {
  const rho = randomChoice([-1, -0.5, 0.5, 0.75]);
  const sigma = 1 / (1 - rho);
  const alpha = randomChoice([0.5, 0.4, 0.6]);
  const beta = Number((1 - alpha).toFixed(2));
  const p1 = randomChoice([1, 2, 4]);
  const p2 = randomChoice([1, 2, 4]);
  const m = randomChoice([60, 100, 120, 150]);

  const opt = solveUMP('ces', p1, p2, m, { alpha, rho });

  return {
    id: `alg-ces-${Date.now()}`,
    topicId: 'cobb-douglas-ces',
    difficulty: 'Algorítmico',
    type: 'numeric',
    prompt: `Un consumidor tiene utilidad CES $u(x_1, x_2) = \\left(${alpha} x_1^{${rho}} + ${beta} x_2^{${rho}}\\right)^{1/(${rho})}$, precios $p_1 = ${p1}$, $p_2 = ${p2}$ e ingreso $m = ${m}$. Calcule la cantidad óptima $x_1^M(p, m)$ (redondee a 2 decimales).`,
    answer: opt.x1,
    unit: 'unidades de x₁',
    steps: [
      `Primero calculamos la elasticidad de sustitución: $\\sigma = \\frac{1}{1 - \\rho} = \\frac{1}{1 - (${rho})} = ${fmt(sigma, 3)}$.`,
      `De la CPO $\\text{TMS} = \\frac{${alpha}}{${beta}}\\left(\\frac{x_2}{x_1}\\right)^{1-\\rho} = \\frac{p_1}{p_2}$ despejamos $\\frac{x_2}{x_1} = \\left(\\frac{${beta}}{${alpha}}\\frac{${p1}}{${p2}}\\right)^{\\sigma}$.`,
      `Sustituyendo en la restricción presupuestaria: $x_1^M = \\frac{m}{p_1 + p_2 \\left(\\frac{${beta}}{${alpha}}\\frac{${p1}}{${p2}}\\right)^{\\sigma}} = \\mathbf{${fmt(opt.x1, 2)}}$ (y $x_2^M = ${fmt(opt.x2, 2)}$).`,
    ],
  };
}

function genQuasilinearKT() {
  const alpha = randomChoice([4, 6, 8]);
  const p1 = randomChoice([1, 2, 4]);
  const p2 = randomChoice([2, 3, 4]);
  const x1Int = Math.pow((alpha * p2) / (2 * p1), 2);
  const thresholdM = p1 * x1Int;

  // Choose interior (~55%) or corner (~45%) explicitly
  const forceCorner = Math.random() < 0.45 && thresholdM >= 8;
  const m = forceCorner
    ? Math.max(4, Math.round(thresholdM * randomChoice([0.5, 0.65, 0.75])))
    : Math.round(thresholdM + randomChoice([16, 24, 36, 48]));

  const opt = solveUMP('quasilinear', p1, p2, m, { alpha });
  const isCorner = opt.solutionType === 'corner-x1';

  return {
    id: `alg-ql-${Date.now()}`,
    topicId: 'optimizacion',
    difficulty: 'Algorítmico',
    type: 'numeric',
    prompt: `Resuelva el UMP con Kuhn-Tucker para la utilidad cuasilineal $u(x_1, x_2) = ${alpha}\\sqrt{x_1} + x_2$ con $p_1 = ${p1}$, $p_2 = ${p2}$ e ingreso $m = ${m}$. ¿Cuál es la demanda óptima $x_1^M(p, m)$?`,
    answer: opt.x1,
    unit: 'unidades de x₁',
    steps: [
      `Calculamos el candidato interior igualando $\\text{TMS} = \\frac{${alpha}}{2\\sqrt{x_1}} = \\frac{p_1}{p_2} = \\frac{${p1}}{${p2}} \\implies x_1^{\\text{int}} = \\left(\\frac{${alpha} \\cdot ${p2}}{2 \\cdot ${p1}}\\right)^2 = ${fmt(x1Int, 2)}$.`,
      `Verificamos si el candidato interior es factible (restricción $x_2 \\ge 0$): el gasto requerido es $p_1 x_1^{\\text{int}} = ${p1} \\times ${fmt(x1Int, 2)} = ${fmt(thresholdM, 2)}$ frente al ingreso $m = ${m}$.`,
      isCorner
        ? `Como $p_1 x_1^{\\text{int}} > m$, la restricción $x_2 \\ge 0$ se activa (<strong>solución de esquina</strong>): $x_2^M = 0$ y $x_1^M = \\frac{m}{p_1} = \\frac{${m}}{${p1}} = \\mathbf{${fmt(opt.x1, 2)}}$.`
        : `Como $p_1 x_1^{\\text{int}} \\le m$, la solución es <strong>interior</strong>: $x_1^M = \\mathbf{${fmt(opt.x1, 2)}}$ y $x_2^M = \\frac{${m} - ${fmt(thresholdM, 2)}}{${p2}} = ${fmt(opt.x2, 2)}$.`,
    ],
  };
}

function genSlutskyElasticity() {
  const epsH = randomChoice([-0.2, -0.3, -0.4, -0.5, -0.6, -0.8]);
  const epsM = randomChoice([-2.0, -1.5, -1.0, 0.5, 1.0, 1.5]);
  const s1 = randomChoice([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
  const epsX = Number((epsH - epsM * s1).toFixed(4));
  const classification = epsX > 0 ? 'Giffen' : epsX < 0 ? 'ordinario' : 'precio-neutral';

  return {
    id: `alg-slu-${Date.now()}`,
    topicId: 'slutsky',
    difficulty: 'Algorítmico',
    type: 'numeric',
    prompt: `Para el bien $1$ se conoce su elasticidad precio compensada $\\varepsilon_{h_1, p_1} = ${epsH}$, su elasticidad ingreso $\\varepsilon_{x_1, m} = ${epsM}$ y su participación en el gasto $S_1 = ${s1}$. Usando la Ecuación de Slutsky en elasticidades, calcule la elasticidad precio marshalliana $\\varepsilon_{x_1, p_1}$.`,
    answer: epsX,
    unit: 'elasticidad (con signo)',
    steps: [
      `La Ecuación de Slutsky en elasticidades es $\\varepsilon_{x_1, p_1} = \\varepsilon_{h_1, p_1} - \\varepsilon_{x_1, m} \\cdot S_1$.`,
      `Sustituyendo los valores: $\\varepsilon_{x_1, p_1} = (${epsH}) - (${epsM})(${s1}) = ${epsH} ${-epsM * s1 >= 0 ? '+' : ''} ${fmt(-epsM * s1, 3)}$.`,
      `Resultado: $\\varepsilon_{x_1, p_1} = \\mathbf{${fmt(epsX, 3)}}$, lo que clasifica al bien $1$ como <strong>${classification}</strong>.`,
    ],
  };
}

function genWelfareVCVE() {
  // Choose clean perfect-square price ratios so sqrt(p1New / p1Old) is exact rational
  const [p1Old, p1New] = randomChoice([
    [4, 1],
    [1, 4],
    [9, 4],
    [4, 9],
    [16, 4],
  ]);
  const p2 = randomChoice([1, 2, 4]);
  const m = randomChoice([60, 120, 180, 240]);
  const askVC = Math.random() < 0.5;

  const res = analyzePriceChange({
    family: 'cobb-douglas',
    p1Old,
    p1New,
    p2,
    m,
    params: { alpha: 0.5, beta: 0.5 },
  });

  const targetName = askVC ? 'Variación Compensatoria ($VC$)' : 'Variación Equivalente ($VE$)';
  const answer = askVC ? res.welfare.VC : res.welfare.VE;

  return {
    id: `alg-wel-${Date.now()}`,
    topicId: 'bienestar',
    difficulty: 'Algorítmico',
    type: 'numeric',
    prompt: `Un consumidor con utilidad $u(x_1, x_2) = x_1^{0.5} x_2^{0.5}$, ingreso $m = ${m}$ y $p_2 = ${p2}$ enfrenta un cambio en el precio del bien $1$ de $p_1^0 = ${p1Old}$ a $p_1^1 = ${p1New}$. Usando la convención unificada de bienestar ($>0$ mejora, $<0$ pérdida), calcule la ${targetName}.`,
    answer,
    unit: 'unidades monetarias (con signo)',
    steps: [
      `Para $u = x_1^{0.5} x_2^{0.5}$, la función de gasto es $e(p, u) = 2u\\sqrt{p_1 p_2}$ y la utilidad indirecta es $V(p, m) = \\frac{m}{2\\sqrt{p_1 p_2}}$.`,
      askVC
        ? `Evaluamos $e(p^1, u_0) = m\\sqrt{\\frac{p_1^1}{p_1^0}} = ${m}\\sqrt{\\frac{${p1New}}{${p1Old}}} = ${fmt(res.welfare.eNewAtU0, 2)}$.`
        : `Evaluamos $e(p^0, u_1) = m\\sqrt{\\frac{p_1^0}{p_1^1}} = ${m}\\sqrt{\\frac{${p1Old}}{${p1New}}} = ${fmt(res.welfare.eOldAtU1, 2)}$.`,
      askVC
        ? `Por lo tanto, $VC = m - e(p^1, u_0) = ${m} - ${fmt(res.welfare.eNewAtU0, 2)} = \\mathbf{${fmt(res.welfare.VC, 2)}}$ (y $VE = ${fmt(res.welfare.VE, 2)},\\; \\Delta EC = ${fmt(res.welfare.deltaEC, 2)}$).`
        : `Por lo tanto, $VE = e(p^0, u_1) - m = ${fmt(res.welfare.eOldAtU1, 2)} - ${m} = \\mathbf{${fmt(res.welfare.VE, 2)}}$ (y $VC = ${fmt(res.welfare.VC, 2)},\\; \\Delta EC = ${fmt(res.welfare.deltaEC, 2)}$).`,
    ],
  };
}

function genRevealedPrefQuiz() {
  const scenarioType = randomChoice(['consistent', 'warp-fail', 'indifference']);
  let obs;
  if (scenarioType === 'consistent') {
    const k = randomChoice([1, 2]);
    obs = [
      { p1: 2 * k, p2: 1 * k, x1: 2, x2: 6 },
      { p1: 1 * k, p2: 2 * k, x1: 6, x2: 2 },
    ];
  } else if (scenarioType === 'warp-fail') {
    const k = randomChoice([1, 2]);
    obs = [
      { p1: 2 * k, p2: 1 * k, x1: 4, x2: 2 },
      { p1: 1 * k, p2: 2 * k, x1: 2, x2: 4 },
    ];
  } else {
    const c = randomChoice([1, 2, 3]);
    obs = [
      { p1: c, p2: c, x1: 5, x2: 1 },
      { p1: c, p2: c, x1: 1, x2: 5 },
    ];
  }

  const res = analyzeRevealedPreferences(obs);
  const options = [
    'Cumple WARP, SARP y GARP (racionalizable con preferencias estrictamente convexas).',
    'Viola WARP, SARP y GARP (inconsistencia directa con CCEI < 1).',
    'Cumple GARP (CCEI = 1), pero viola SARP (empate presupuestario / indiferencia).',
    'Cumple SARP pero viola GARP.',
  ];

  let correctIndex = 0;
  if (!res.satisfiesGARP) correctIndex = 1;
  else if (!res.satisfiesSARP) correctIndex = 2;

  const E = res.E;

  return {
    id: `alg-rev-${Date.now()}`,
    topicId: 'preferencias-reveladas',
    difficulty: 'Algorítmico',
    type: 'mcq',
    prompt: `Se observan dos elecciones de un consumidor: en $t = 0$, $p^0 = (${obs[0].p1}, ${obs[0].p2})$ y $x^0 = (${obs[0].x1}, ${obs[0].x2})$; en $t = 1$, $p^1 = (${obs[1].p1}, ${obs[1].p2})$ y $x^1 = (${obs[1].x1}, ${obs[1].x2})$. ¿Cuál es el diagnóstico exacto de preferencias reveladas?`,
    options,
    correctIndex,
    explanation: `Calculamos la matriz de gasto: $p^0\\cdot x^0 = ${E[0][0]}$ vs. $p^0\\cdot x^1 = ${E[0][1]}$; y $p^1\\cdot x^1 = ${E[1][1]}$ vs. $p^1\\cdot x^0 = ${E[1][0]}$. Así, WARP: <strong>${res.satisfiesWARP ? 'Cumple' : 'Viola'}</strong>, SARP: <strong>${res.satisfiesSARP ? 'Cumple' : 'Viola'}</strong>, GARP: <strong>${res.satisfiesGARP ? 'Cumple' : 'Viola'}</strong>, con $\\text{CCEI} = ${fmt(res.ccei, 3)}$.`,
  };
}

export const GENERATORS = [
  { id: 'cd', topicIds: ['cobb-douglas-ces', 'demandas'], label: 'Cobb-Douglas (UMP / EMP)', fn: genCobbDouglas },
  { id: 'ces', topicIds: ['cobb-douglas-ces'], label: 'CES y Elasticidad σ', fn: genCesOptimum },
  { id: 'ql', topicIds: ['optimizacion'], label: 'Cuasilineal y Kuhn-Tucker', fn: genQuasilinearKT },
  { id: 'slu', topicIds: ['slutsky'], label: 'Slutsky en Elasticidades', fn: genSlutskyElasticity },
  { id: 'wel', topicIds: ['bienestar'], label: 'Bienestar Exacto (VC / VE)', fn: genWelfareVCVE },
  { id: 'rev', topicIds: ['preferencias-reveladas'], label: 'Diagnóstico WARP / SARP / GARP', fn: genRevealedPrefQuiz },
];

export function generateAlgorithmicExercise(topicFilter = 'all') {
  const pool =
    topicFilter === 'all'
      ? GENERATORS
      : GENERATORS.filter((g) => g.topicIds.includes(topicFilter));

  if (pool.length === 0) {
    return null;
  }
  const picked = randomChoice(pool);
  return picked.fn();
}
