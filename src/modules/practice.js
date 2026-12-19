/**
 * EconLab Micro — Practice Module
 * Hybrid practice engine: Curated conceptual/theoretical bank + Algorithmic numerical generators.
 */

import { TOPICS, getTopicById } from '../data/topics.js';
import { PRACTICE_BANK } from '../data/practiceBank.js';
import { generateAlgorithmicExercise, GENERATORS } from '../data/practiceGenerators.js';
import { loadState, recordPracticeResult } from '../state/storage.js';
import { approxEqual, fmt } from '../math/utils.js';
import { renderMath } from '../ui/mathRender.js';

export function renderPractice(container, query = {}) {
  let topicFilter = TOPICS.some((t) => t.id === query.topic) ? query.topic : 'all';
  let mode = 'mixed'; // 'mixed' | 'curated' | 'algorithmic'
  let curatedQueue = [];
  let currentQuestion = null;
  let answered = false;
  let userCorrect = false;
  let selectedOption = null;
  let numericInputValue = '';

  function buildCuratedQueue() {
    const pool =
      topicFilter === 'all'
        ? [...PRACTICE_BANK]
        : PRACTICE_BANK.filter((q) => q.topicId === topicFilter);
    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    curatedQueue = pool;
  }

  function hasAlgorithmicForTopic(tid) {
    if (tid === 'all') return true;
    return GENERATORS.some((g) => g.topicIds.includes(tid));
  }

  function pickNextQuestion() {
    answered = false;
    userCorrect = false;
    selectedOption = null;
    numericInputValue = '';

    const canAlg = hasAlgorithmicForTopic(topicFilter);
    let pickAlg = false;

    if (mode === 'algorithmic') {
      pickAlg = canAlg;
    } else if (mode === 'mixed') {
      pickAlg = canAlg && Math.random() < 0.45;
    }

    if (pickAlg) {
      currentQuestion = generateAlgorithmicExercise(topicFilter);
      if (currentQuestion) return;
    }

    if (curatedQueue.length === 0) buildCuratedQueue();
    currentQuestion = curatedQueue.shift() || PRACTICE_BANK[0];
  }

  function render() {
    const state = loadState();
    const pr = state.practice;
    const accuracy = pr.totalAttempts > 0 ? Math.round((pr.totalCorrect / pr.totalAttempts) * 100) : 0;
    const topicMeta = currentQuestion ? getTopicById(currentQuestion.topicId) : TOPICS[0];
    const canAlg = hasAlgorithmicForTopic(topicFilter);

    const topicOptionsHTML = [
      `<option value="all" ${topicFilter === 'all' ? 'selected' : ''}>Todos los temas (8)</option>`,
      ...TOPICS.map(
        (t) =>
          `<option value="${t.id}" ${topicFilter === t.id ? 'selected' : ''}>${t.order}. ${t.shortTitle}</option>`
      ),
    ].join('');

    let interactionHTML = '';
    if (currentQuestion.type === 'mcq') {
      const letters = ['A', 'B', 'C', 'D'];
      interactionHTML = `
        <div class="options-list">
          ${currentQuestion.options
            .map((opt, idx) => {
              let cls = 'option-btn';
              if (answered) {
                if (idx === currentQuestion.correctIndex) cls += ' correct';
                else if (idx === selectedOption) cls += ' incorrect';
              }
              return `
                <button
                  type="button"
                  class="${cls}"
                  data-opt="${idx}"
                  ${answered ? 'disabled' : ''}
                >
                  <span class="option-letter">${letters[idx]}</span>
                  <span>${opt}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    } else {
      interactionHTML = `
        <form id="numeric-form" class="numeric-answer-row">
          <label for="numeric-input" class="sr-only">Respuesta numérica</label>
          <input
            type="text"
            inputmode="decimal"
            id="numeric-input"
            class="text-input numeric-input"
            placeholder="Ej. 12.50"
            value="${numericInputValue}"
            ${answered ? 'disabled' : ''}
            autocomplete="off"
          />
          <span style="font-size:0.85rem; color:var(--text-muted);">${currentQuestion.unit || ''}</span>
          <button type="submit" class="btn btn-primary" ${answered ? 'disabled' : ''}>
            Verificar respuesta
          </button>
        </form>
        <p style="font-size:0.78rem; color:var(--text-muted); margin-top:0.45rem;">
          Se acepta tolerancia numérica de ±2% (puedes usar punto decimal o signo negativo).
        </p>
      `;
    }

    let feedbackHTML = '';
    if (answered) {
      const stepsHTML = currentQuestion.steps
        ? `<ol class="step-list">${currentQuestion.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`
        : `<p style="color:var(--text); margin:0;">${currentQuestion.explanation}</p>`;

      feedbackHTML = `
        <div class="feedback-panel ${userCorrect ? 'is-correct' : 'is-incorrect'}">
          <div class="feedback-title">
            ${
              userCorrect
                ? '✓ ¡Respuesta correcta!'
                : currentQuestion.type === 'numeric'
                ? `✕ Incorrecto — Valor esperado: ${fmt(currentQuestion.answer, 2)}`
                : '✕ Respuesta incorrecta'
            }
          </div>
          ${stepsHTML}
          <div style="margin-top:1rem; display:flex; flex-wrap:wrap; gap:0.6rem;">
            <button type="button" class="btn btn-primary btn-sm" id="next-question-btn">
              Siguiente ejercicio →
            </button>
            <a class="btn btn-secondary btn-sm" href="#/study?topic=${currentQuestion.topicId}">
              Repasar teoría del tema
            </a>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="container">
        <div class="page-header">
          <div>
            <span class="page-eyebrow">Módulo 2 · Practice</span>
            <h1>Práctica Conceptual y Algorítmica</h1>
            <p class="page-subtitle">
              Combina preguntas conceptuales de posgrado con ejercicios numéricos generados dinámicamente con verificación inmediata y derivación paso a paso.
            </p>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <span class="badge badge-primary">Precisión: ${accuracy}% (${pr.totalCorrect}/${pr.totalAttempts})</span>
            <span class="badge badge-amber">Racha actual: ${pr.currentStreak}</span>
          </div>
        </div>

        <div class="practice-controls-bar">
          <div class="filter-group">
            <label for="practice-topic-select" style="font-size:0.86rem; font-weight:600;">Tema:</label>
            <select id="practice-topic-select" class="select-input">${topicOptionsHTML}</select>
          </div>

          <div class="tabs" role="tablist" aria-label="Modo de práctica">
            <button type="button" class="tab-btn ${mode === 'mixed' ? 'active' : ''}" data-mode="mixed">Mixto</button>
            <button type="button" class="tab-btn ${mode === 'curated' ? 'active' : ''}" data-mode="curated">Conceptual</button>
            <button type="button" class="tab-btn ${mode === 'algorithmic' ? 'active' : ''}" data-mode="algorithmic">Numérico / Algorítmico</button>
          </div>

          <button type="button" class="btn btn-secondary btn-sm" id="skip-question-btn">
            Nueva instancia ↻
          </button>
        </div>

        ${
          mode === 'algorithmic' && !canAlg
            ? `
          <div class="callout callout-info" style="margin-bottom:1rem;">
            Este tema (<strong>${getTopicById(topicFilter).shortTitle}</strong>) es puramente conceptual/axiomático; mostrando pregunta del banco curado. Los generadores numéricos cubren Optimización, Demandas, Slutsky, Bienestar, Preferencias Reveladas y Cobb-Douglas/CES.
          </div>
        `
            : ''
        }

        <div class="card question-card">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem;">
            <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
              <span class="badge badge-secondary">${topicMeta.order}. ${topicMeta.shortTitle}</span>
              <span class="badge ${currentQuestion.difficulty === 'Algorítmico' ? 'badge-amber' : 'badge-primary'}">
                ${currentQuestion.difficulty === 'Algorítmico' ? 'Generado algorítmicamente' : 'Banco conceptual'}
              </span>
            </div>
            <span style="font-size:0.78rem; color:var(--text-muted);">
              ${currentQuestion.type === 'numeric' ? 'Respuesta numérica' : 'Opción múltiple'}
            </span>
          </div>

          <div class="question-statement">${currentQuestion.prompt}</div>

          ${interactionHTML}
          ${feedbackHTML}
        </div>
      </div>
    `;

    renderMath(container);
    attachEvents();
  }

  function attachEvents() {
    const topicSelect = container.querySelector('#practice-topic-select');
    if (topicSelect) {
      topicSelect.addEventListener('change', (e) => {
        topicFilter = e.target.value;
        buildCuratedQueue();
        pickNextQuestion();
        render();
      });
    }

    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        pickNextQuestion();
        render();
      });
    });

    const skipBtn = container.querySelector('#skip-question-btn');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        pickNextQuestion();
        render();
      });
    }

    container.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        selectedOption = Number(btn.dataset.opt);
        answered = true;
        userCorrect = selectedOption === currentQuestion.correctIndex;
        recordPracticeResult({
          topicId: currentQuestion.topicId,
          correct: userCorrect,
          mode: currentQuestion.difficulty === 'Algorítmico' ? 'algorithmic' : 'curated',
        });
        render();
      });
    });

    const numForm = container.querySelector('#numeric-form');
    if (numForm) {
      numForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (answered) return;
        const input = container.querySelector('#numeric-input');
        const raw = (input?.value || '').trim().replace(',', '.');
        const parsed = Number(raw);
        if (!raw || !Number.isFinite(parsed)) {
          input?.focus();
          return;
        }
        numericInputValue = raw;
        answered = true;
        userCorrect = approxEqual(parsed, currentQuestion.answer, 0.02, 0.02);
        recordPracticeResult({
          topicId: currentQuestion.topicId,
          correct: userCorrect,
          mode: 'algorithmic',
        });
        render();
      });
    }

    const nextBtn = container.querySelector('#next-question-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        pickNextQuestion();
        render();
      });
    }
  }

  buildCuratedQueue();
  pickNextQuestion();
  render();
}
