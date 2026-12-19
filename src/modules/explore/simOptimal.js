/**
 * EconLab Micro — Simulator 1: Optimal Consumer Choice
 * Supports Cobb-Douglas, CES, Perfect Substitutes, Leontief, and Quasilinear utilities.
 */

import {
  UTILITY_FAMILIES,
  solveUMP,
  sampleIndifferenceCurve,
} from '../../math/consumer.js';
import { createPlot, niceMax } from '../../ui/svgChart.js';
import { fmt } from '../../math/utils.js';
import { renderMath } from '../../ui/mathRender.js';

export function renderSimOptimal(container) {
  const state = {
    family: 'cobb-douglas',
    p1: 4,
    p2: 4,
    m: 100,
    alpha: 0.5,
    beta: 1,
    rho: -0.5,
  };

  function getParams() {
    if (state.family === 'leontief') {
      return { alpha: state.alpha * 2, beta: state.beta };
    }
    if (state.family === 'quasilinear') {
      return { alpha: state.alpha * 12 }; // alpha in [1.2, 10.8]
    }
    return { alpha: state.alpha, rho: state.rho };
  }

  function buildFormulaTex() {
    const p = getParams();
    switch (state.family) {
      case 'cobb-douglas':
        return `u(x_1, x_2) = x_1^{${fmt(p.alpha, 2)}} x_2^{${fmt(1 - p.alpha, 2)}}`;
      case 'ces': {
        const sigma = 1 / (1 - p.rho);
        const rhoLabel = Math.abs(p.rho) < 1e-3 ? '0 \\;(\\text{Cobb-Douglas})' : fmt(p.rho, 2);
        return `u(x_1, x_2) = \\left(${fmt(p.alpha, 2)} x_1^{${fmt(p.rho, 2)}} + ${fmt(1 - p.alpha, 2)} x_2^{${fmt(p.rho, 2)}}\\right)^{1/(${fmt(p.rho, 2)})}, \\quad \\rho = ${rhoLabel},\\; \\sigma = ${fmt(sigma, 2)}`;
      }
      case 'perfect-substitutes':
        return `u(x_1, x_2) = ${fmt(p.alpha, 2)} x_1 + ${fmt(1 - p.alpha, 2)} x_2`;
      case 'leontief':
        return `u(x_1, x_2) = \\min\\{${fmt(p.alpha, 2)} x_1,\\; ${fmt(p.beta, 2)} x_2\\}`;
      case 'quasilinear':
        return `u(x_1, x_2) = ${fmt(p.alpha, 1)}\\sqrt{x_1} + x_2`;
      default:
        return '';
    }
  }

  function updateVisuals() {
    const params = getParams();
    const opt = solveUMP(state.family, state.p1, state.p2, state.m, params);

    const xInt = state.m / state.p1;
    const yInt = state.m / state.p2;
    const xMax = niceMax(Math.max(xInt * 1.25, opt.x1 * 1.35, 10));
    const yMax = niceMax(Math.max(yInt * 1.25, opt.x2 * 1.35, 10));

    const plot = createPlot({
      width: 580,
      height: 410,
      xMin: 0,
      xMax,
      yMin: 0,
      yMax,
      xLabel: 'Bien 1 (x₁)',
      yLabel: 'Bien 2 (x₂)',
    });

    // Shaded budget set
    plot.addPolygon(
      [
        [0, 0],
        [xInt, 0],
        [0, yInt],
      ],
      { fill: 'var(--chart-area-cs)' }
    );

    // Reference indifference curves (below and above optimal utility)
    const levels = [0.65, 1.35];
    levels.forEach((mult) => {
      const uVal = opt.u * mult;
      if (uVal > 0) {
        const pts = sampleIndifferenceCurve(state.family, uVal, params, xMax, yMax);
        plot.addPath(pts, {
          stroke: 'var(--chart-ic-alt)',
          width: 1.4,
          dash: '5 4',
          opacity: 0.65,
        });
      }
    });

    // Optimal indifference curve
    const optPts = sampleIndifferenceCurve(state.family, opt.u, params, xMax, yMax);
    plot.addPath(optPts, {
      stroke: 'var(--chart-ic)',
      width: 2.6,
    });

    // Expansion ray for Leontief
    if (state.family === 'leontief') {
      const slope = params.alpha / params.beta;
      const rx = Math.min(xMax, yMax / slope);
      plot.addLine(0, 0, rx, rx * slope, {
        stroke: 'var(--chart-budget-comp)',
        width: 1.4,
        dash: '4 4',
        opacity: 0.85,
      });
    }

    // Budget line
    plot.addLine(0, yInt, xInt, 0, {
      stroke: opt.solutionType === 'multiple' ? 'var(--chart-point-b)' : 'var(--chart-budget)',
      width: opt.solutionType === 'multiple' ? 3.5 : 2.3,
    });

    // Intercept labels
    plot.addLabel(xInt, 0, `m/p₁=${fmt(xInt, 1)}`, {
      fill: 'var(--chart-budget)',
      anchor: 'middle',
      dy: -6,
      size: 10,
    });
    plot.addLabel(0, yInt, `m/p₂=${fmt(yInt, 1)}`, {
      fill: 'var(--chart-budget)',
      anchor: 'start',
      dx: 6,
      dy: 4,
      size: 10,
    });

    // Guides & Optimal Point
    plot.addGuides(opt.x1, opt.x2);
    plot.addPoint(opt.x1, opt.x2, {
      fill: 'var(--chart-point-c)',
      radius: 6.2,
      label: `x* (${fmt(opt.x1, 1)}, ${fmt(opt.x2, 1)})`,
      dx: 10,
      dy: -10,
    });

    const chartHost = container.querySelector('#sim-opt-chart');
    if (chartHost) {
      chartHost.innerHTML = '';
      chartHost.appendChild(plot.svg);
    }

    const formulaBox = container.querySelector('#sim-opt-formula');
    if (formulaBox) {
      formulaBox.innerHTML = `$$${buildFormulaTex()}$$`;
      renderMath(formulaBox);
    }

    const tmsDisplay = !Number.isFinite(opt.tms)
      ? state.family === 'leontief'
        ? 'Indefinida'
        : '∞'
      : fmt(opt.tms, 2);

    const kpiHost = container.querySelector('#sim-opt-kpis');
    if (kpiHost) {
      kpiHost.innerHTML = `
        <div class="kpi-card">
          <span class="kpi-label">Óptimo x₁*</span>
          <span class="kpi-value">${fmt(opt.x1, 2)}</span>
          <span class="kpi-sub">Gasto S₁ = ${(opt.s1 * 100).toFixed(1)}%</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Óptimo x₂*</span>
          <span class="kpi-value">${fmt(opt.x2, 2)}</span>
          <span class="kpi-sub">Gasto S₂ = ${(opt.s2 * 100).toFixed(1)}%</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Utilidad máxima u*</span>
          <span class="kpi-value">${fmt(opt.u, 2)}</span>
          <span class="kpi-sub">V(p₁, p₂, m)</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">TMS(x*) vs. p₁/p₂</span>
          <span class="kpi-value">${tmsDisplay} / ${fmt(opt.priceRatio, 2)}</span>
          <span class="kpi-sub">${opt.solutionType === 'interior' ? 'Tangencia interior' : opt.solutionType === 'kink' ? 'Vértice Leontief' : opt.solutionType === 'multiple' ? 'Infinitos óptimos' : 'Solución de esquina'}</span>
        </div>
      `;
    }

    const noteHost = container.querySelector('#sim-opt-note');
    if (noteHost) {
      const isSpecial = opt.solutionType !== 'interior';
      noteHost.className = `callout ${isSpecial ? 'callout-warn' : 'callout-info'}`;
      noteHost.innerHTML = `<strong>Diagnóstico económico:</strong> ${opt.note}`;
    }
  }

  function renderLayout() {
    const familyOptions = UTILITY_FAMILIES.map(
      (f) => `<option value="${f.id}" ${state.family === f.id ? 'selected' : ''}>${f.name}</option>`
    ).join('');

    const showRho = state.family === 'ces';
    const showBeta = state.family === 'leontief';
    const alphaLabel =
      state.family === 'quasilinear'
        ? 'Parámetro α (peso de √x₁)'
        : state.family === 'leontief'
        ? 'Coeficiente α (en αx₁)'
        : 'Parámetro α';
    const alphaValDisplay =
      state.family === 'quasilinear'
        ? fmt(state.alpha * 12, 1)
        : state.family === 'leontief'
        ? fmt(state.alpha * 2, 2)
        : fmt(state.alpha, 2);

    container.innerHTML = `
      <div class="sim-grid">
        <aside class="sim-controls-panel">
          <div>
            <h3 style="margin-bottom:0.25rem;">Parámetros del Consumidor</h3>
            <p style="font-size:0.82rem; margin:0;">Ajusta precios, ingreso y tecnología de preferencias en tiempo real.</p>
          </div>

          <div class="control-group">
            <label for="opt-family" class="control-header">Función de utilidad</label>
            <select id="opt-family" class="select-input">${familyOptions}</select>
          </div>

          <div class="control-group">
            <div class="control-header">
              <label for="opt-p1">Precio p₁</label>
              <span class="control-val" id="val-p1">${fmt(state.p1, 1)}</span>
            </div>
            <input type="range" id="opt-p1" class="range-slider" min="1" max="15" step="0.5" value="${state.p1}" />
          </div>

          <div class="control-group">
            <div class="control-header">
              <label for="opt-p2">Precio p₂</label>
              <span class="control-val" id="val-p2">${fmt(state.p2, 1)}</span>
            </div>
            <input type="range" id="opt-p2" class="range-slider" min="1" max="15" step="0.5" value="${state.p2}" />
          </div>

          <div class="control-group">
            <div class="control-header">
              <label for="opt-m">Ingreso monetario m</label>
              <span class="control-val" id="val-m">${fmt(state.m, 0)}</span>
            </div>
            <input type="range" id="opt-m" class="range-slider" min="20" max="240" step="5" value="${state.m}" />
          </div>

          <div class="control-group">
            <div class="control-header">
              <label for="opt-alpha">${alphaLabel}</label>
              <span class="control-val" id="val-alpha">${alphaValDisplay}</span>
            </div>
            <input type="range" id="opt-alpha" class="range-slider" min="0.1" max="0.9" step="0.05" value="${state.alpha}" />
          </div>

          ${
            showBeta
              ? `
            <div class="control-group">
              <div class="control-header">
                <label for="opt-beta">Coeficiente β (en βx₂)</label>
                <span class="control-val" id="val-beta">${fmt(state.beta, 2)}</span>
              </div>
              <input type="range" id="opt-beta" class="range-slider" min="0.2" max="2.0" step="0.1" value="${state.beta}" />
            </div>
          `
              : ''
          }

          ${
            showRho
              ? `
            <div class="control-group">
              <div class="control-header">
                <label for="opt-rho">Parámetro CES ρ (σ = 1/(1−ρ))</label>
                <span class="control-val" id="val-rho">${fmt(state.rho, 2)} (σ=${fmt(1 / (1 - state.rho), 2)})</span>
              </div>
              <input type="range" id="opt-rho" class="range-slider" min="-5" max="0.9" step="0.1" value="${state.rho}" />
              <div class="preset-pills" style="margin-top:0.25rem;">
                <button type="button" class="preset-pill" data-rho="-4">Casi Leontief (−4)</button>
                <button type="button" class="preset-pill" data-rho="0">Cobb-Douglas (0)</button>
                <button type="button" class="preset-pill" data-rho="0.7">Alta sust. (0.7)</button>
              </div>
            </div>
          `
              : ''
          }

          <button type="button" class="btn btn-secondary btn-sm" id="opt-reset">Restablecer valores</button>
        </aside>

        <div class="sim-visual-stack">
          <div class="chart-card">
            <div class="chart-card-head">
              <h3 class="chart-title">Plano de Consumo (x₁, x₂)</h3>
              <div class="chart-legend">
                <span class="legend-item"><span class="legend-swatch" style="background:var(--chart-budget);"></span>Recta presupuestaria</span>
                <span class="legend-item"><span class="legend-swatch" style="background:var(--chart-ic);"></span>CI óptima (u*)</span>
                <span class="legend-item"><span class="legend-swatch dashed" style="color:var(--chart-ic-alt);"></span>Otras CI</span>
                <span class="legend-item"><span class="legend-dot" style="background:var(--chart-point-c);"></span>Óptimo x*</span>
              </div>
            </div>
            <div id="sim-opt-formula" class="formula-box" style="margin-top:0; margin-bottom:0.75rem;"></div>
            <div id="sim-opt-chart" class="svg-container"></div>
          </div>

          <div class="kpi-grid" id="sim-opt-kpis"></div>
          <div id="sim-opt-note" class="callout callout-info"></div>
        </div>
      </div>
    `;

    attachListeners();
    updateVisuals();
  }

  function attachListeners() {
    container.querySelector('#opt-family')?.addEventListener('change', (e) => {
      state.family = e.target.value;
      renderLayout();
    });

    const bindSlider = (id, key, labelId, formatter) => {
      const input = container.querySelector(`#${id}`);
      const label = container.querySelector(`#${labelId}`);
      if (!input) return;
      input.addEventListener('input', () => {
        state[key] = Number(input.value);
        if (label) label.textContent = formatter(state[key]);
        updateVisuals();
      });
    };

    bindSlider('opt-p1', 'p1', 'val-p1', (v) => fmt(v, 1));
    bindSlider('opt-p2', 'p2', 'val-p2', (v) => fmt(v, 1));
    bindSlider('opt-m', 'm', 'val-m', (v) => fmt(v, 0));
    bindSlider('opt-alpha', 'alpha', 'val-alpha', (v) =>
      state.family === 'quasilinear'
        ? fmt(v * 12, 1)
        : state.family === 'leontief'
        ? fmt(v * 2, 2)
        : fmt(v, 2)
    );
    bindSlider('opt-beta', 'beta', 'val-beta', (v) => fmt(v, 2));
    bindSlider('opt-rho', 'rho', 'val-rho', (v) => `${fmt(v, 2)} (σ=${fmt(1 / (1 - v), 2)})`);

    container.querySelectorAll('[data-rho]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.rho = Number(btn.dataset.rho);
        const slider = container.querySelector('#opt-rho');
        const label = container.querySelector('#val-rho');
        if (slider) slider.value = String(state.rho);
        if (label) label.textContent = `${fmt(state.rho, 2)} (σ=${fmt(1 / (1 - state.rho), 2)})`;
        updateVisuals();
      });
    });

    container.querySelector('#opt-reset')?.addEventListener('click', () => {
      state.p1 = 4;
      state.p2 = 4;
      state.m = 100;
      state.alpha = 0.5;
      state.beta = 1;
      state.rho = -0.5;
      renderLayout();
    });
  }

  renderLayout();
}
