/**
 * EconLab Micro — Simulator 3: Revealed Preference Lab (WARP, SARP, GARP & Afriat CCEI)
 * Editable observations table, 5 verified presets, budget-line SVG plot,
 * expenditure & revealed preference matrices, and exact cycle / CCEI diagnostics.
 */

import {
  REVEALED_PREF_PRESETS,
  analyzeRevealedPreferences,
} from '../../math/revealedPref.js';
import { createPlot, niceMax } from '../../ui/svgChart.js';
import { fmt } from '../../math/utils.js';
import { renderMath } from '../../ui/mathRender.js';

const OBS_COLORS = ['#1e3a5f', '#0f5c4d', '#b46917', '#7c3aed', '#0369a1', '#be185d'];

export function renderSimRevealed(container) {
  let observations = REVEALED_PREF_PRESETS[0].observations.map((o) => ({ ...o }));
  let activePresetNote = REVEALED_PREF_PRESETS[0].description;

  function renderAnalysis() {
    const res = analyzeRevealedPreferences(observations);
    const n = observations.length;

    // Determine plot bounds
    let maxX = 4;
    let maxY = 4;
    observations.forEach((o) => {
      const m = o.p1 * o.x1 + o.p2 * o.x2;
      if (o.p1 > 0) maxX = Math.max(maxX, m / o.p1, o.x1);
      if (o.p2 > 0) maxY = Math.max(maxY, m / o.p2, o.x2);
    });
    const xMax = niceMax(maxX * 1.15);
    const yMax = niceMax(maxY * 1.15);

    const plot = createPlot({
      width: 540,
      height: 380,
      xMin: 0,
      xMax,
      yMin: 0,
      yMax,
      xLabel: 'x₁',
      yLabel: 'x₂',
    });

    const violatingSet = new Set();
    res.garpViolations.forEach((v) => v.cycle.forEach((idx) => violatingSet.add(idx)));
    res.warpViolations.forEach((v) => {
      violatingSet.add(v.s);
      violatingSet.add(v.t);
    });

    // Plot budget lines and chosen bundles
    observations.forEach((o, i) => {
      const color = OBS_COLORS[i % OBS_COLORS.length];
      const m = o.p1 * o.x1 + o.p2 * o.x2;
      const xInt = o.p1 > 0 ? m / o.p1 : xMax;
      const yInt = o.p2 > 0 ? m / o.p2 : yMax;

      plot.addLine(0, yInt, xInt, 0, {
        stroke: color,
        width: violatingSet.has(i) ? 2.5 : 1.9,
        dash: violatingSet.has(i) ? null : '5 3',
        opacity: 0.9,
      });

      const supDigits = ['⁰', '¹', '²', '³', '⁴', '⁵'];
      const offsets = [
        { dx: 9, dy: -8 },
        { dx: -22, dy: -8 },
        { dx: 9, dy: 14 },
        { dx: -22, dy: 14 },
        { dx: 10, dy: 2 },
        { dx: -24, dy: 2 },
      ];
      const off = offsets[i % offsets.length];

      plot.addPoint(o.x1, o.x2, {
        fill: color,
        radius: violatingSet.has(i) ? 6.2 : 5.4,
        label: `x${supDigits[i] || i}`,
        dx: off.dx,
        dy: off.dy,
      });
    });

    const chartHost = container.querySelector('#sim-rev-chart');
    if (chartHost) {
      chartHost.innerHTML = '';
      chartHost.appendChild(plot.svg);
    }

    // Axiom status cards
    const statusHost = container.querySelector('#sim-rev-status');
    if (statusHost) {
      const cceiClass = res.ccei >= 0.95 ? 'pass' : 'fail';
      statusHost.innerHTML = `
        <div class="axiom-card ${res.satisfiesWARP ? 'pass' : 'fail'}">
          <div class="axiom-name">WARP</div>
          <div class="axiom-verdict">${res.satisfiesWARP ? '✓ Cumple' : '✕ Viola'}</div>
        </div>
        <div class="axiom-card ${res.satisfiesSARP ? 'pass' : 'fail'}">
          <div class="axiom-name">SARP</div>
          <div class="axiom-verdict">${res.satisfiesSARP ? '✓ Cumple' : '✕ Viola'}</div>
        </div>
        <div class="axiom-card ${res.satisfiesGARP ? 'pass' : 'fail'}">
          <div class="axiom-name">GARP</div>
          <div class="axiom-verdict">${res.satisfiesGARP ? '✓ Cumple' : '✕ Viola'}</div>
        </div>
        <div class="axiom-card ${cceiClass}">
          <div class="axiom-name">CCEI (Afriat)</div>
          <div class="axiom-verdict">${fmt(res.ccei, 3)}</div>
        </div>
      `;
    }

    // Matrices (Expenditure E[s][t] + Revealed Relations)
    const matrixHost = container.querySelector('#sim-rev-matrix');
    if (matrixHost) {
      const headers = observations.map((_, t) => `<th>$x^${t}$</th>`).join('');
      const rows = observations
        .map((_, s) => {
          const cells = observations
            .map((__, t) => {
              const cost = fmt(res.E[s][t], 1);
              if (s === t) {
                return `<td class="matrix-cell-diag mono">${cost}</td>`;
              }
              let rel = '—';
              let cls = '';
              if (res.PD[s][t]) {
                rel = '$P^D$';
                cls = 'matrix-cell-pd';
              } else if (res.RD[s][t]) {
                rel = '$R^D$';
                cls = 'matrix-cell-rd';
              } else if (res.R[s][t]) {
                rel = '$R$';
                cls = 'matrix-cell-r';
              }
              return `<td class="${cls}"><span class="mono">${cost}</span><br /><small>${rel}</small></td>`;
            })
            .join('');
          return `<tr><th>$p^${s}$</th>${cells}</tr>`;
        })
        .join('');

      matrixHost.innerHTML = `
        <table class="data-table">
          <thead>
            <tr><th>$p^s \\cdot x^t$</th>${headers}</tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
      renderMath(matrixHost);
    }

    // Diagnostic explanation
    const diagHost = container.querySelector('#sim-rev-diag');
    if (diagHost) {
      let msg = '';
      if (res.satisfiesSARP && res.satisfiesGARP) {
        msg = `<strong>Consistente con racionalidad:</strong> No existen ciclos ni violaciones de WARP, SARP o GARP ($\\text{CCEI} = 1.000$). Por el Teorema de Afriat (1967), existe una función de utilidad continua, monótona y cóncava que racionaliza exactamente estas ${n} observaciones.`;
      } else if (res.satisfiesGARP && !res.satisfiesSARP) {
        const pair = res.sarpViolations[0];
        msg = `<strong>Cumple GARP pero viola SARP (indiferencia):</strong> Existen canastas distintas con igual costo ($x^${pair.s} R x^${pair.t}$ y $x^${pair.t} R^D x^${pair.s}$, sin desigualdad estricta $P^D$). Es racionalizable por preferencias débilmente convexas (p. ej., sustitutos perfectos), con $\\text{CCEI} = 1.000$.`;
      } else {
        const g = res.garpViolations[0];
        const cycleLabel = g ? g.cycle.map((i) => `x^${i}`).join(' \\to ') : '';
        const thresholdText =
          res.ccei >= 0.95
            ? 'Aunque viola GARP, supera el umbral empírico de Varian ($0.95$).'
            : 'Se ubica por debajo del umbral de Varian ($0.95$), indicando una inconsistencia sustancial.';
        msg = `<strong>Violación de GARP detectada:</strong> Ciclo infractor $${cycleLabel}$ (con relación estricta $x^${g.t} P^D x^${g.s}$). El índice de eficiencia crítica de Afriat es $\\text{CCEI} = ${fmt(res.ccei, 3)}$ (habría que contraer el presupuesto un $${fmt((1 - res.ccei) * 100, 1)}\\%$ para eliminar la inconsistencia). ${thresholdText}`;
      }

      diagHost.className = `callout ${res.satisfiesGARP ? 'callout-info' : 'callout-warn'}`;
      diagHost.innerHTML = `
        <p style="margin-bottom:0.45rem;">${msg}</p>
        <p style="font-size:0.8rem; color:var(--text-muted); margin:0;">
          <em>Nota teórica ($n = 2$ bienes):</em> Para datos con desigualdades estrictas en dos bienes, WARP y GARP son equivalentes; los contraejemplos que cumplen WARP pero violan SARP/GARP requieren $n \\ge 3$ bienes.
        </p>
      `;
      renderMath(diagHost);
    }
  }

  function renderLayout() {
    const presetButtons = REVEALED_PREF_PRESETS.map(
      (p) => `<button type="button" class="preset-pill" data-preset="${p.id}">${p.name}</button>`
    ).join('');

    const tableRows = observations
      .map(
        (o, idx) => `
        <tr>
          <td><span class="legend-dot" style="background:${OBS_COLORS[idx % OBS_COLORS.length]};"></span> <strong>t=${idx}</strong></td>
          <td><input type="number" min="0.1" step="0.5" data-idx="${idx}" data-field="p1" value="${o.p1}" aria-label="p1 observación ${idx}" /></td>
          <td><input type="number" min="0.1" step="0.5" data-idx="${idx}" data-field="p2" value="${o.p2}" aria-label="p2 observación ${idx}" /></td>
          <td><input type="number" min="0" step="0.5" data-idx="${idx}" data-field="x1" value="${o.x1}" aria-label="x1 observación ${idx}" /></td>
          <td><input type="number" min="0" step="0.5" data-idx="${idx}" data-field="x2" value="${o.x2}" aria-label="x2 observación ${idx}" /></td>
          <td>
            <button type="button" class="btn btn-ghost btn-sm" data-remove="${idx}" ${observations.length <= 2 ? 'disabled' : ''} aria-label="Eliminar observación ${idx}">✕</button>
          </td>
        </tr>
      `
      )
      .join('');

    container.innerHTML = `
      <div class="sim-grid">
        <aside class="sim-controls-panel">
          <div>
            <h3 style="margin-bottom:0.25rem;">Observaciones (pᵗ, xᵗ)</h3>
            <p style="font-size:0.82rem; margin:0;">Edita precios y canastas o elige un caso clásico para evaluar WARP, SARP, GARP y CCEI.</p>
          </div>

          <div class="control-group">
            <span class="control-header">Escenarios precargados</span>
            <div class="preset-pills">${presetButtons}</div>
          </div>

          <p style="font-size:0.8rem; color:var(--text-muted); margin:0;" id="rev-preset-note">${activePresetNote}</p>

          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Obs.</th>
                  <th>p₁</th>
                  <th>p₂</th>
                  <th>x₁</th>
                  <th>x₂</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>${tableRows}</tbody>
            </table>
          </div>

          <button type="button" class="btn btn-secondary btn-sm" id="rev-add-row" ${observations.length >= 6 ? 'disabled' : ''}>
            + Agregar observación (${observations.length}/6)
          </button>
        </aside>

        <div class="sim-visual-stack">
          <div class="axiom-status-grid" id="sim-rev-status"></div>

          <div class="dual-chart-grid">
            <div class="chart-card">
              <div class="chart-card-head">
                <h3 class="chart-title">Rectas Presupuestarias y Canastas</h3>
                <span style="font-size:0.78rem; color:var(--text-muted);">Plano ℝ²₊</span>
              </div>
              <div id="sim-rev-chart" class="svg-container"></div>
            </div>

            <div class="chart-card">
              <div class="chart-card-head">
                <h3 class="chart-title">Matriz de Gasto y Preferencia Revelada</h3>
                <span style="font-size:0.75rem; color:var(--text-muted);">Pᴰ estricta · Rᴰ directa · R indirecta</span>
              </div>
              <div class="data-table-wrap" id="sim-rev-matrix"></div>
            </div>
          </div>

          <div id="sim-rev-diag" class="callout callout-info"></div>
        </div>
      </div>
    `;

    attachListeners();
    renderAnalysis();
  }

  function attachListeners() {
    container.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = REVEALED_PREF_PRESETS.find((p) => p.id === btn.dataset.preset);
        if (!preset) return;
        observations = preset.observations.map((o) => ({ ...o }));
        activePresetNote = preset.description;
        renderLayout();
      });
    });

    container.querySelectorAll('input[data-idx]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const idx = Number(inp.dataset.idx);
        const field = inp.dataset.field;
        const val = Number(inp.value);
        if (!Number.isFinite(val)) return;
        const minAllowed = field.startsWith('p') ? 0.1 : 0;
        observations[idx][field] = Math.max(minAllowed, val);
        renderAnalysis();
      });
    });

    container.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (observations.length <= 2) return;
        observations.splice(Number(btn.dataset.remove), 1);
        activePresetNote = 'Conjunto personalizado editado por el usuario.';
        renderLayout();
      });
    });

    container.querySelector('#rev-add-row')?.addEventListener('click', () => {
      if (observations.length >= 6) return;
      observations.push({ p1: 1.5, p2: 1.5, x1: 3, x2: 3 });
      activePresetNote = 'Conjunto personalizado editado por el usuario.';
      renderLayout();
    });
  }

  renderLayout();
}
