/**
 * EconLab Micro — Explore Module Hub
 * Hosts the 3 interactive graduate microeconomics simulators.
 */

import { renderSimOptimal } from './simOptimal.js';
import { renderSimSlutsky } from './simSlutsky.js';
import { renderSimRevealed } from './simRevealed.js';

const SIMULATORS = [
  {
    id: 'optimal',
    title: '1. Elección Óptima',
    desc: 'Cobb-Douglas, CES (σ), Sustitutos, Leontief y Cuasilineal con soluciones de esquina.',
    render: renderSimOptimal,
  },
  {
    id: 'slutsky',
    title: '2. Slutsky y Bienestar',
    desc: 'Descomposición Hicks vs. Slutsky, demandas, VC, ΔEC, VE y cotas de Laspeyres/Paasche.',
    render: renderSimSlutsky,
  },
  {
    id: 'revealed',
    title: '3. Preferencias Reveladas',
    desc: 'Verificador interactivo de WARP, SARP, GARP, matriz de gasto y CCEI de Afriat.',
    render: renderSimRevealed,
  },
];

export function renderExplore(container, query = {}) {
  let activeSimId = SIMULATORS.some((s) => s.id === query.sim) ? query.sim : 'optimal';

  function render() {
    const switcherHTML = SIMULATORS.map(
      (s) => `
      <button
        type="button"
        class="sim-tab-card ${s.id === activeSimId ? 'active' : ''}"
        data-sim="${s.id}"
        aria-pressed="${s.id === activeSimId}"
      >
        <span class="sim-tab-title">${s.title}</span>
        <span class="sim-tab-desc">${s.desc}</span>
      </button>
    `
    ).join('');

    container.innerHTML = `
      <div class="container">
        <div class="page-header">
          <div>
            <span class="page-eyebrow">Módulo 3 · Explore</span>
            <h1>Simuladores Interactivos de Microeconomía</h1>
            <p class="page-subtitle">
              Modifica precios, ingreso, parámetros estructurales y conjuntos de elecciones para visualizar equilibrios óptimos, efectos sustitución e ingreso, bienestar y axiomas de preferencia revelada.
            </p>
          </div>
        </div>

        <div class="sim-switcher" role="tablist" aria-label="Selector de simulador">
          ${switcherHTML}
        </div>

        <div id="explore-stage"></div>
      </div>
    `;

    container.querySelectorAll('[data-sim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSimId = btn.dataset.sim;
        render();
      });
    });

    const sim = SIMULATORS.find((s) => s.id === activeSimId) || SIMULATORS[0];
    const stage = container.querySelector('#explore-stage');
    if (stage) sim.render(stage);
  }

  render();
}
