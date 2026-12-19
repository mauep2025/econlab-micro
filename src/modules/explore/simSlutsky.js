/**
 * EconLab Micro — Simulator 2: Slutsky / Hicks Decomposition & Welfare Changes
 * Dual synchronized view: (A) Consumption space (x1, x2) and (B) Demand space (x1, p1).
 * Unified welfare sign convention (positive = welfare improvement): VC = m - e(p1, u0), VE = e(p0, u1) - m.
 */

import {
  UTILITY_FAMILIES,
  solveUMP,
  solveEMP,
  sampleIndifferenceCurve,
} from '../../math/consumer.js';
import { analyzePriceChange } from '../../math/slutskyWelfare.js';
import { createPlot, niceMax } from '../../ui/svgChart.js';
import { fmt, fmtSigned } from '../../math/utils.js';
import { renderMath } from '../../ui/mathRender.js';

export function renderSimSlutsky(container) {
  const state = {
    family: 'cobb-douglas',
    decompMode: 'hicks', // 'hicks' | 'slutsky'
    p1Old: 6,
    p1New: 3,
    p2: 4,
    m: 120,
    alpha: 0.5,
    rho: -0.5,
  };

  const supportedFamilies = UTILITY_FAMILIES.filter((f) => f.supportsSlutsky);

  function getParams() {
    if (state.family === 'leontief') return { alpha: 1, beta: 1 };
    if (state.family === 'quasilinear') return { alpha: state.alpha * 14 };
    return { alpha: state.alpha, rho: state.rho };
  }

  function updateVisuals() {
    const params = getParams();
    const res = analyzePriceChange({
      family: state.family,
      p1Old: state.p1Old,
      p1New: state.p1New,
      p2: state.p2,
      m: state.m,
      params,
    });

    const active = state.decompMode === 'hicks' ? res.hicks : res.slutsky;
    const { A, C } = res;
    const B = active.B;

    // =================== CHART A: Consumption Space (x1, x2) ===================
    const xIntOld = state.m / state.p1Old;
    const xIntNew = state.m / state.p1New;
    const xIntComp = B.mComp / state.p1New;
    const yIntBase = state.m / state.p2;
    const yIntComp = B.mComp / state.p2;

    const xMax = niceMax(Math.max(xIntOld, xIntNew, xIntComp, A.x1, B.x1, C.x1) * 1.15);
    const yMax = niceMax(Math.max(yIntBase, yIntComp, A.x2, B.x2, C.x2) * 1.18);

    const plotA = createPlot({
      width: 480,
      height: 360,
      xMin: 0,
      xMax,
      yMin: 0,
      yMax,
      xLabel: 'x₁',
      yLabel: 'x₂',
    });

    // Indifference curves u0 and u1
    plotA.addPath(sampleIndifferenceCurve(state.family, A.u, params, xMax, yMax), {
      stroke: 'var(--chart-point-a)',
      width: 2.1,
    });
    plotA.addPath(sampleIndifferenceCurve(state.family, C.u, params, xMax, yMax), {
      stroke: 'var(--chart-point-c)',
      width: 2.3,
    });

    // Budget lines: Initial, New, and Compensated (dashed)
    plotA.addLine(0, yIntBase, xIntOld, 0, {
      stroke: 'var(--chart-budget)',
      width: 2,
    });
    plotA.addLine(0, yIntBase, xIntNew, 0, {
      stroke: 'var(--chart-budget-new)',
      width: 2.1,
    });
    plotA.addLine(0, yIntComp, xIntComp, 0, {
      stroke: 'var(--chart-budget-comp)',
      width: 1.9,
      dash: '6 4',
    });

    // Points A, B, C
    plotA.addGuides(A.x1, A.x2, { stroke: 'var(--chart-point-a)', opacity: 0.35 });
    plotA.addGuides(B.x1, B.x2, { stroke: 'var(--chart-point-b)', opacity: 0.35 });
    plotA.addGuides(C.x1, C.x2, { stroke: 'var(--chart-point-c)', opacity: 0.35 });

    plotA.addPoint(A.x1, A.x2, { fill: 'var(--chart-point-a)', radius: 5.5, label: 'A', dx: -16, dy: -8 });
    plotA.addPoint(B.x1, B.x2, { fill: 'var(--chart-point-b)', radius: 5.5, label: state.decompMode === 'hicks' ? 'B (Hicks)' : 'B (Slutsky)', dx: 8, dy: 14 });
    plotA.addPoint(C.x1, C.x2, { fill: 'var(--chart-point-c)', radius: 5.8, label: 'C', dx: 8, dy: -8 });

    const hostA = container.querySelector('#sim-slu-chart-a');
    if (hostA) {
      hostA.innerHTML = '';
      hostA.appendChild(plotA.svg);
    }

    // =================== CHART B: Demand Space (x1, p1) ===================
    const pLow = Math.min(state.p1Old, state.p1New);
    const pHigh = Math.max(state.p1Old, state.p1New);
    const pMaxPlot = niceMax(Math.max(pHigh * 1.35, 10));
    const pMinPlot = Math.max(0.6, pLow * 0.45);

    const marshPts = [];
    const hicks0Pts = [];
    const hicks1Pts = [];
    let maxDemandX = Math.max(A.x1, C.x1, B.x1, 5);

    const steps = 90;
    for (let i = 0; i <= steps; i += 1) {
      const p = pMinPlot + (i / steps) * (pMaxPlot - pMinPlot);
      const xm = solveUMP(state.family, p, state.p2, state.m, params).x1;
      const h0 = solveEMP(state.family, p, state.p2, A.u, params).h1;
      const h1 = solveEMP(state.family, p, state.p2, C.u, params).h1;
      if (p >= pLow * 0.85) {
        maxDemandX = Math.max(maxDemandX, xm, h0, h1);
      }
      marshPts.push([xm, p]);
      hicks0Pts.push([h0, p]);
      hicks1Pts.push([h1, p]);
    }

    const xDemMax = niceMax(Math.min(maxDemandX * 1.2, Math.max(A.x1, C.x1) * 2.4 + 4));

    const plotB = createPlot({
      width: 480,
      height: 360,
      xMin: 0,
      xMax: xDemMax,
      yMin: 0,
      yMax: pMaxPlot,
      xLabel: 'Cantidad x₁',
      yLabel: 'Precio p₁',
    });

    // Shaded area for ΔEC (between p1Old and p1New under Marshallian demand)
    if (Math.abs(state.p1New - state.p1Old) > 0.05) {
      const areaPts = [[0, pLow]];
      const nArea = 40;
      for (let i = 0; i <= nArea; i += 1) {
        const p = pLow + (i / nArea) * (pHigh - pLow);
        const xm = solveUMP(state.family, p, state.p2, state.m, params).x1;
        areaPts.push([xm, p]);
      }
      areaPts.push([0, pHigh]);
      plotB.addPolygon(areaPts, { fill: 'var(--chart-area-cs)' });
    }

    // Horizontal price lines
    plotB.addLine(0, state.p1Old, xDemMax, state.p1Old, {
      stroke: 'var(--chart-point-a)',
      width: 1.2,
      dash: '4 4',
      opacity: 0.65,
    });
    plotB.addLine(0, state.p1New, xDemMax, state.p1New, {
      stroke: 'var(--chart-point-c)',
      width: 1.2,
      dash: '4 4',
      opacity: 0.65,
    });

    // Curves: Hicksian u0, Hicksian u1, Marshallian
    plotB.addPath(hicks0Pts, { stroke: 'var(--chart-point-b)', width: 1.9, dash: '5 3' });
    plotB.addPath(hicks1Pts, { stroke: 'var(--chart-ic-new)', width: 1.9, dash: '3 3' });
    plotB.addPath(marshPts, { stroke: 'var(--chart-point-c)', width: 2.6 });

    plotB.addPoint(A.x1, state.p1Old, { fill: 'var(--chart-point-a)', radius: 5, label: 'A', dx: 8, dy: -6 });
    plotB.addPoint(C.x1, state.p1New, { fill: 'var(--chart-point-c)', radius: 5, label: 'C', dx: 8, dy: -6 });

    const hostB = container.querySelector('#sim-slu-chart-b');
    if (hostB) {
      hostB.innerHTML = '';
      hostB.appendChild(plotB.svg);
    }

    // =================== KPIs & Diagnostic Tables ===================
    const w = res.welfare;
    const loc = res.localSlutsky;
    const kpiHost = container.querySelector('#sim-slu-kpis');
    if (kpiHost) {
      kpiHost.innerHTML = `
        <div class="kpi-card">
          <span class="kpi-label">Efecto Total (Δx₁)</span>
          <span class="kpi-value">${fmtSigned(res.totalEffectX1, 2)}</span>
          <span class="kpi-sub">A → C (${fmt(A.x1, 2)} → ${fmt(C.x1, 2)})</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Efecto Sustitución (${state.decompMode === 'hicks' ? 'Hicks' : 'Slutsky'})</span>
          <span class="kpi-value">${fmtSigned(active.esX1, 2)}</span>
          <span class="kpi-sub">A → B (m_comp = ${fmt(B.mComp, 2)})</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Efecto Ingreso</span>
          <span class="kpi-value">${fmtSigned(active.eiX1, 2)}</span>
          <span class="kpi-sub">B → C</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Variación Compensatoria (VC)</span>
          <span class="kpi-value">${fmtSigned(w.VC, 2)}</span>
          <span class="kpi-sub">m − e(p¹, u₀)</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Δ Excedente Consumidor (ΔEC)</span>
          <span class="kpi-value">${fmtSigned(w.deltaEC, 2)}</span>
          <span class="kpi-sub">−∫ x₁ᴹ(p₁) dp₁</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Variación Equivalente (VE)</span>
          <span class="kpi-value">${fmtSigned(w.VE, 2)}</span>
          <span class="kpi-sub">e(p⁰, u₁) − m</span>
        </div>
      `;
    }

    const detailsHost = container.querySelector('#sim-slu-details');
    if (detailsHost) {
      const qlNote =
        state.family === 'quasilinear' && A.solutionType === 'interior' && C.solutionType === 'interior'
          ? ' <strong>Caso cuasilineal interior:</strong> el efecto ingreso en $x_1$ es cero, por lo que $VC = \\Delta EC = VE$ coinciden exactamente.'
          : '';
      detailsHost.innerHTML = `
        <div class="grid-2">
          <div class="callout callout-info">
            <strong>Cotas observables de Laspeyres y Paasche:</strong><br />
            • En niveles: $Q_L^{\\text{nivel}} = ${fmtSigned(w.Q_L_level, 2)} \\ge VE = ${fmtSigned(w.VE, 2)}$<br />
            • En niveles: $VC = ${fmtSigned(w.VC, 2)} \\ge ${fmtSigned(w.Q_P_level, 2)} = Q_P^{\\text{nivel}}$<br />
            • En cocientes: $Q_L = ${fmt(w.Q_L_ratio, 3)} \\ge ${fmt(w.VE_ratio, 3)}$ y $${fmt(w.VC_ratio, 3)} \\ge ${fmt(w.Q_P_ratio, 3)} = Q_P$.
          </div>
          <div class="callout">
            <strong>Ecuación de Slutsky local en $A$ (elasticidades):</strong><br />
            $\\varepsilon_{x_1, p_1} = \\varepsilon_{h_1, p_1} - \\varepsilon_{x_1, m} S_1$<br />
            $${fmt(loc.epsX1P1, 2)} \\approx ${fmt(loc.epsH1P1, 2)} - (${fmt(loc.epsX1M, 2)})(${fmt(loc.s1, 2)})$<br />
            <span style="font-size:0.8rem; color:var(--text-muted);">Nota de convención: $VC > 0$ indica ganancia de bienestar (convención Boadway de compensación requerida $= -VC = ${fmtSigned(-w.VC, 2)}$).${qlNote}</span>
          </div>
        </div>
      `;
      renderMath(detailsHost);
    }
  }

  function renderLayout() {
    const familyOptions = supportedFamilies
      .map((f) => `<option value="${f.id}" ${state.family === f.id ? 'selected' : ''}>${f.name}</option>`)
      .join('');

    container.innerHTML = `
      <div class="sim-grid">
        <aside class="sim-controls-panel">
          <div>
            <h3 style="margin-bottom:0.25rem;">Cambio en Precio p₁</h3>
            <p style="font-size:0.82rem; margin:0;">Compara Hicks vs. Slutsky y evalúa VC, ΔEC y VE exactos.</p>
          </div>

          <div class="control-group">
            <label for="slu-family" class="control-header">Función de utilidad</label>
            <select id="slu-family" class="select-input">${familyOptions}</select>
          </div>

          <div class="control-group">
            <span class="control-header">Método de descomposición</span>
            <div class="tabs" style="width:100%;">
              <button type="button" class="tab-btn ${state.decompMode === 'hicks' ? 'active' : ''}" data-decomp="hicks" style="flex:1;">Hicks (u₀ fija)</button>
              <button type="button" class="tab-btn ${state.decompMode === 'slutsky' ? 'active' : ''}" data-decomp="slutsky" style="flex:1;">Slutsky (x⁰ fija)</button>
            </div>
          </div>

          <div class="control-group">
            <div class="control-header">
              <label for="slu-p1-old">Precio inicial p₁⁰</label>
              <span class="control-val" id="val-slu-p1-old">${fmt(state.p1Old, 1)}</span>
            </div>
            <input type="range" id="slu-p1-old" class="range-slider" min="1.5" max="12" step="0.5" value="${state.p1Old}" />
          </div>

          <div class="control-group">
            <div class="control-header">
              <label for="slu-p1-new">Precio nuevo p₁¹</label>
              <span class="control-val" id="val-slu-p1-new">${fmt(state.p1New, 1)}</span>
            </div>
            <input type="range" id="slu-p1-new" class="range-slider" min="1.5" max="12" step="0.5" value="${state.p1New}" />
          </div>

          <div class="control-group">
            <div class="control-header">
              <label for="slu-p2">Precio p₂</label>
              <span class="control-val" id="val-slu-p2">${fmt(state.p2, 1)}</span>
            </div>
            <input type="range" id="slu-p2" class="range-slider" min="1" max="10" step="0.5" value="${state.p2}" />
          </div>

          <div class="control-group">
            <div class="control-header">
              <label for="slu-m">Ingreso monetario m</label>
              <span class="control-val" id="val-slu-m">${fmt(state.m, 0)}</span>
            </div>
            <input type="range" id="slu-m" class="range-slider" min="40" max="240" step="10" value="${state.m}" />
          </div>

          ${
            state.family !== 'leontief'
              ? `
            <div class="control-group">
              <div class="control-header">
                <label for="slu-alpha">Parámetro α</label>
                <span class="control-val" id="val-slu-alpha">${state.family === 'quasilinear' ? fmt(state.alpha * 14, 1) : fmt(state.alpha, 2)}</span>
              </div>
              <input type="range" id="slu-alpha" class="range-slider" min="0.15" max="0.85" step="0.05" value="${state.alpha}" />
            </div>
          `
              : ''
          }

          ${
            state.family === 'ces'
              ? `
            <div class="control-group">
              <div class="control-header">
                <label for="slu-rho">Parámetro CES ρ</label>
                <span class="control-val" id="val-slu-rho">${fmt(state.rho, 2)} (σ=${fmt(1 / (1 - state.rho), 2)})</span>
              </div>
              <input type="range" id="slu-rho" class="range-slider" min="-4" max="0.8" step="0.1" value="${state.rho}" />
            </div>
          `
              : ''
          }

          <button type="button" class="btn btn-secondary btn-sm" id="slu-reset">Restablecer escenario</button>
        </aside>

        <div class="sim-visual-stack">
          <div class="dual-chart-grid">
            <div class="chart-card">
              <div class="chart-card-head">
                <h3 class="chart-title">Descomposición en (x₁, x₂)</h3>
                <div class="chart-legend">
                  <span class="legend-item"><span class="legend-dot" style="background:var(--chart-point-a);"></span>A (Inicial)</span>
                  <span class="legend-item"><span class="legend-dot" style="background:var(--chart-point-b);"></span>B (Comp.)</span>
                  <span class="legend-item"><span class="legend-dot" style="background:var(--chart-point-c);"></span>C (Final)</span>
                </div>
              </div>
              <div id="sim-slu-chart-a" class="svg-container"></div>
            </div>

            <div class="chart-card">
              <div class="chart-card-head">
                <h3 class="chart-title">Demandas Marshalliana y Hicksianas</h3>
                <div class="chart-legend">
                  <span class="legend-item"><span class="legend-swatch" style="background:var(--chart-point-c);"></span>x₁ᴹ(p₁)</span>
                  <span class="legend-item"><span class="legend-swatch dashed" style="color:var(--chart-point-b);"></span>h₁(p₁, u₀)</span>
                  <span class="legend-item"><span class="legend-swatch dashed" style="color:var(--chart-ic-new);"></span>h₁(p₁, u₁)</span>
                </div>
              </div>
              <div id="sim-slu-chart-b" class="svg-container"></div>
            </div>
          </div>

          <div class="kpi-grid" id="sim-slu-kpis"></div>
          <div id="sim-slu-details"></div>
        </div>
      </div>
    `;

    attachListeners();
    updateVisuals();
  }

  function attachListeners() {
    container.querySelector('#slu-family')?.addEventListener('change', (e) => {
      state.family = e.target.value;
      renderLayout();
    });

    container.querySelectorAll('[data-decomp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.decompMode = btn.dataset.decomp;
        container.querySelectorAll('[data-decomp]').forEach((b) =>
          b.classList.toggle('active', b.dataset.decomp === state.decompMode)
        );
        updateVisuals();
      });
    });

    const bind = (id, key, labelId, formatFn) => {
      const input = container.querySelector(`#${id}`);
      const label = container.querySelector(`#${labelId}`);
      if (!input) return;
      input.addEventListener('input', () => {
        state[key] = Number(input.value);
        if (label) label.textContent = formatFn(state[key]);
        updateVisuals();
      });
    };

    bind('slu-p1-old', 'p1Old', 'val-slu-p1-old', (v) => fmt(v, 1));
    bind('slu-p1-new', 'p1New', 'val-slu-p1-new', (v) => fmt(v, 1));
    bind('slu-p2', 'p2', 'val-slu-p2', (v) => fmt(v, 1));
    bind('slu-m', 'm', 'val-slu-m', (v) => fmt(v, 0));
    bind('slu-alpha', 'alpha', 'val-slu-alpha', (v) =>
      state.family === 'quasilinear' ? fmt(v * 14, 1) : fmt(v, 2)
    );
    bind('slu-rho', 'rho', 'val-slu-rho', (v) => `${fmt(v, 2)} (σ=${fmt(1 / (1 - v), 2)})`);

    container.querySelector('#slu-reset')?.addEventListener('click', () => {
      state.p1Old = 6;
      state.p1New = 3;
      state.p2 = 4;
      state.m = 120;
      state.alpha = 0.5;
      state.rho = -0.5;
      renderLayout();
    });
  }

  renderLayout();
}
