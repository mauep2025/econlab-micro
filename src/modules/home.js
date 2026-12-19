/**
 * EconLab Micro — Home Dashboard Module
 * Displays platform overview, quick module navigation, live topic progress, and localStorage backup tools.
 */

import { TOPICS, TRACK_INFO } from '../data/topics.js';
import { ALL_FLASHCARDS, getFlashcardsByTopic } from '../data/study/index.js';
import {
  loadState,
  exportProgressJSON,
  importProgressJSON,
  resetProgress,
} from '../state/storage.js';
import { showToast } from '../ui/toast.js';

export function renderHome(container) {
  function render() {
    const state = loadState();
    const totalCards = ALL_FLASHCARDS.length;
    const masteredCards = ALL_FLASHCARDS.filter(
      (c) => state.flashcards[c.id] === 'mastered'
    ).length;

    const pr = state.practice;
    const accuracy =
      pr.totalAttempts > 0 ? Math.round((pr.totalCorrect / pr.totalAttempts) * 100) : 0;

    const topicRowsHTML = TOPICS.map((t) => {
      const cards = getFlashcardsByTopic(t.id);
      const tMastered = cards.filter((c) => state.flashcards[c.id] === 'mastered').length;
      const pctCards = cards.length ? Math.round((tMastered / cards.length) * 100) : 0;
      const pStats = pr.byTopic[t.id] || { attempts: 0, correct: 0 };
      const pAcc =
        pStats.attempts > 0 ? `${Math.round((pStats.correct / pStats.attempts) * 100)}%` : '—';

      return `
        <div class="topic-progress-row">
          <div class="topic-progress-head">
            <a href="#/study?topic=${t.id}" class="topic-progress-title">${t.order}. ${t.shortTitle}</a>
            <span class="topic-progress-meta">Flashcards ${tMastered}/${cards.length} · Práctica ${pAcc}</span>
          </div>
          <div class="progress-track" aria-label="Progreso en ${t.shortTitle}: ${pctCards}%">
            <div class="progress-fill" style="width:${pctCards}%;"></div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-top:0.15rem;">
            <span style="font-size:0.78rem; color:var(--text-muted);">${t.subtitle}</span>
            <a href="#/practice?topic=${t.id}" style="font-size:0.78rem; font-weight:600; white-space:nowrap;">Practicar →</a>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="container">
        <section class="hero-panel">
          <div>
            <span class="page-eyebrow">${TRACK_INFO.platform} · ${TRACK_INFO.level}</span>
            <h1>${TRACK_INFO.name}</h1>
            <p class="page-subtitle" style="font-size:1.05rem;">
              <strong>${TRACK_INFO.slogan}</strong> Plataforma interactiva para estudiar definiciones y teoremas de teoría del consumidor, resolver ejercicios algorítmicos y explorar simuladores económicos en tiempo real.
            </p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/study">Comenzar en Study</a>
              <a class="btn btn-secondary" href="#/practice">Resolver ejercicios</a>
              <a class="btn btn-secondary" href="#/explore">Abrir simuladores</a>
            </div>
          </div>

          <div class="hero-stats-box" aria-label="Resumen de progreso local">
            <div class="stat-tile">
              <span class="stat-value">${masteredCards}/${totalCards}</span>
              <span class="stat-label">Flashcards dominadas</span>
            </div>
            <div class="stat-tile">
              <span class="stat-value">${accuracy}%</span>
              <span class="stat-label">Precisión en Practice</span>
            </div>
            <div class="stat-tile">
              <span class="stat-value">${pr.totalAttempts}</span>
              <span class="stat-label">Ejercicios respondidos</span>
            </div>
            <div class="stat-tile">
              <span class="stat-value">${pr.bestStreak}</span>
              <span class="stat-label">Mejor racha de aciertos</span>
            </div>
          </div>
        </section>

        <section style="margin-bottom:2rem;">
          <div class="grid-3">
            <article class="card card-interactive module-card">
              <div>
                <div class="module-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                  </svg>
                </div>
                <h3>1. Study</h3>
                <p>Guías estructuradas de los 8 temas con axiomas, teoremas, fórmulas en LaTeX e intuición económica, junto a 56 flashcards interactivas.</p>
              </div>
              <a class="btn btn-secondary btn-sm" href="#/study">Ir a Study →</a>
            </article>

            <article class="card card-interactive module-card mod-secondary">
              <div>
                <div class="module-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 11l3 3L22 4"></path>
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                  </svg>
                </div>
                <h3>2. Practice</h3>
                <p>Práctica híbrida: 32 preguntas conceptuales de posgrado más 6 generadores algorítmicos de ejercicios numéricos con derivación paso a paso.</p>
              </div>
              <a class="btn btn-secondary btn-sm" href="#/practice">Ir a Practice →</a>
            </article>

            <article class="card card-interactive module-card mod-amber">
              <div>
                <div class="module-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="20" x2="18" y2="10"></line>
                    <line x1="12" y1="20" x2="12" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="14"></line>
                  </svg>
                </div>
                <h3>3. Explore</h3>
                <p>Tres simuladores gráficos: Elección Óptima (Cobb-Douglas, CES, Leontief, Cuasilineal), Slutsky y Bienestar (VC/VE/ΔEC) y WARP/SARP/GARP con CCEI.</p>
              </div>
              <a class="btn btn-secondary btn-sm" href="#/explore">Ir a Explore →</a>
            </article>
          </div>
        </section>

        <section>
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:baseline; gap:0.5rem; margin-bottom:0.9rem;">
            <h2>Cobertura y Progreso por Tema</h2>
            <span style="font-size:0.84rem; color:var(--text-muted);">8 temas de Teoría del Consumidor</span>
          </div>
          <div class="grid-2">${topicRowsHTML}</div>
        </section>

        <section class="data-actions-bar" aria-label="Gestión de progreso local">
          <div>
            <h4 style="margin-bottom:0.2rem;">Progreso local en tu navegador</h4>
            <p style="font-size:0.82rem; margin:0;">
              Tus datos se guardan exclusivamente en <code>localStorage</code> (sin servidores ni cuentas). Puedes respaldar o restaurar tu avance en formato JSON.
            </p>
          </div>
          <div class="data-actions-btns">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-export-json">Exportar JSON</button>
            <label class="btn btn-secondary btn-sm" style="margin:0;">
              Importar JSON
              <input type="file" id="input-import-json" accept="application/json,.json" class="sr-only" />
            </label>
            <button type="button" class="btn btn-danger-outline btn-sm" id="btn-reset-progress">Reiniciar progreso</button>
          </div>
        </section>
      </div>
    `;

    attachListeners();
  }

  function attachListeners() {
    container.querySelector('#btn-export-json')?.addEventListener('click', () => {
      const json = exportProgressJSON();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `econlab-micro-progreso-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Progreso exportado en formato JSON.');
    });

    container.querySelector('#input-import-json')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          importProgressJSON(String(reader.result || ''));
          showToast('Progreso importado correctamente.');
          render();
        } catch (err) {
          showToast(err.message || 'No se pudo importar el archivo JSON.', 'error');
        }
      };
      reader.readAsText(file);
    });

    container.querySelector('#btn-reset-progress')?.addEventListener('click', () => {
      const ok = window.confirm(
        '¿Deseas reiniciar todo tu progreso local (flashcards dominadas e historial de práctica)? Esta acción no se puede deshacer.'
      );
      if (!ok) return;
      resetProgress({ keepTheme: true });
      showToast('Progreso local reiniciado.');
      render();
    });
  }

  render();
}
