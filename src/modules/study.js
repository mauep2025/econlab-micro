/**
 * EconLab Micro — Study Module
 * Dual-view per topic: Structured Academic Guide + Interactive 3D Flashcards with mastery tracking.
 */

import { TOPICS, getTopicById } from '../data/topics.js';
import { STUDY_BY_TOPIC, getFlashcardsByTopic } from '../data/study/index.js';
import { getCardStatus, setCardStatus } from '../state/storage.js';
import { renderMath } from '../ui/mathRender.js';
import { showToast } from '../ui/toast.js';

export function renderStudy(container, query = {}) {
  let activeTopicId = TOPICS.some((t) => t.id === query.topic) ? query.topic : TOPICS[0].id;
  let activeTab = query.tab === 'flashcards' ? 'flashcards' : 'guide';
  let onlyReview = false;
  let cardIndex = 0;
  let isFlipped = false;
  let deckOrder = null;

  function getDeck() {
    const raw = getFlashcardsByTopic(activeTopicId);
    const filtered = onlyReview
      ? raw.filter((c) => getCardStatus(c.id) !== 'mastered')
      : raw;
    if (deckOrder && deckOrder.length === filtered.length) {
      const map = new Map(filtered.map((c) => [c.id, c]));
      const ordered = deckOrder.map((id) => map.get(id)).filter(Boolean);
      if (ordered.length === filtered.length) return ordered;
    }
    return filtered;
  }

  function topicMasteredCount(topicId) {
    const cards = getFlashcardsByTopic(topicId);
    const mastered = cards.filter((c) => getCardStatus(c.id) === 'mastered').length;
    return { mastered, total: cards.length };
  }

  function render() {
    const topic = getTopicById(activeTopicId);
    const content = STUDY_BY_TOPIC[activeTopicId];
    const deck = getDeck();
    if (cardIndex >= deck.length) cardIndex = Math.max(0, deck.length - 1);

    const sidebarHTML = TOPICS.map((t) => {
      const counts = topicMasteredCount(t.id);
      return `
        <button
          type="button"
          class="topic-nav-btn ${t.id === activeTopicId ? 'active' : ''}"
          data-topic="${t.id}"
        >
          <span>${t.order}. ${t.shortTitle}</span>
          <span class="topic-nav-count">${counts.mastered}/${counts.total}</span>
        </button>
      `;
    }).join('');

    let mainViewHTML = '';
    if (activeTab === 'guide') {
      const blocksHTML = content.blocks
        .map((b) => {
          const typeClass =
            b.kind === 'axiom'
              ? 'type-axiom'
              : b.kind === 'theorem'
              ? 'type-theorem'
              : b.kind === 'formula'
              ? 'type-formula'
              : b.kind === 'intuition'
              ? 'type-intuition'
              : '';
          const badgeClass =
            b.kind === 'intuition'
              ? 'badge-amber'
              : b.kind === 'axiom'
              ? 'badge-secondary'
              : 'badge-primary';
          const formulaHTML = b.formula
            ? `<div class="formula-box">$$${b.formula}$$</div>`
            : '';
          const bulletsHTML =
            b.bullets && b.bullets.length
              ? `<ul class="academic-list">${b.bullets.map((item) => `<li>${item}</li>`).join('')}</ul>`
              : '';

          return `
            <article class="academic-block ${typeClass}">
              <div class="academic-block-head">
                <h3 class="academic-block-title">${b.title}</h3>
                <span class="badge ${badgeClass}">${b.badge}</span>
              </div>
              <p>${b.body}</p>
              ${formulaHTML}
              ${bulletsHTML}
            </article>
          `;
        })
        .join('');

      mainViewHTML = `
        <div class="card" style="margin-bottom: 1rem;">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.75rem; margin-bottom:0.5rem;">
            <span class="badge badge-primary">Tema ${topic.order} de ${TOPICS.length}</span>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <a class="btn btn-secondary btn-sm" href="#/practice?topic=${topic.id}">Practicar este tema</a>
              <a class="btn btn-ghost btn-sm" href="#/explore?sim=${topic.simulatorLink}">Ver en Explore →</a>
            </div>
          </div>
          <h2>${topic.title}</h2>
          <p>${content.summary}</p>
        </div>
        <div class="study-section-stack">${blocksHTML}</div>
      `;
    } else {
      const counts = topicMasteredCount(activeTopicId);
      const currentCard = deck[cardIndex];
      const status = currentCard ? getCardStatus(currentCard.id) : null;

      mainViewHTML = `
        <div class="card">
          <div class="flashcard-toolbar">
            <div>
              <h2 style="margin-bottom:0.15rem;">Flashcards · ${topic.shortTitle}</h2>
              <p style="font-size:0.86rem; margin:0;">
                Dominadas en este tema: <strong class="mono">${counts.mastered} / ${counts.total}</strong>
              </p>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center;">
              <button type="button" class="btn btn-secondary btn-sm" id="fc-filter-toggle">
                ${onlyReview ? 'Mostrar todas' : 'Solo por repasar'}
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="fc-shuffle">Barajar</button>
            </div>
          </div>

          ${
            !currentCard
              ? `
            <div class="callout callout-info" style="text-align:center; padding:2rem;">
              <h3 style="margin-bottom:0.4rem;">¡Dominaste todas las tarjetas de este tema!</h3>
              <p>Puedes desactivar el filtro «Solo por repasar» para revisarlas de nuevo o avanzar al siguiente tema.</p>
              <button type="button" class="btn btn-primary btn-sm" id="fc-show-all-empty" style="margin-top:0.5rem;">
                Ver todas las tarjetas
              </button>
            </div>
          `
              : `
            <div class="flashcard-stage">
              <div
                class="flashcard-inner ${isFlipped ? 'flipped' : ''}"
                id="flashcard-flip-area"
                role="button"
                tabindex="0"
                aria-label="Voltear tarjeta de estudio"
              >
                <div class="flashcard-face flashcard-front">
                  <div class="flashcard-meta">
                    <span>Tarjeta ${cardIndex + 1} de ${deck.length}</span>
                    <span class="badge ${
                      status === 'mastered'
                        ? 'badge-success'
                        : status === 'review'
                        ? 'badge-amber'
                        : 'badge-neutral'
                    }">
                      ${status === 'mastered' ? 'Dominada' : status === 'review' ? 'Por repasar' : 'Sin clasificar'}
                    </span>
                  </div>
                  <div class="flashcard-body">
                    <div class="flashcard-prompt">${currentCard.front}</div>
                  </div>
                  <div class="flashcard-hint">
                    <span>Haz clic o presiona <kbd>Espacio</kbd> para ver la respuesta</span>
                    <span>Frente</span>
                  </div>
                </div>

                <div class="flashcard-face flashcard-back">
                  <div class="flashcard-meta">
                    <span>Respuesta · ${topic.shortTitle}</span>
                    <span class="badge badge-primary">Rigor de posgrado</span>
                  </div>
                  <div class="flashcard-body">
                    <div>${currentCard.back}</div>
                  </div>
                  <div class="flashcard-hint">
                    <span>Clasifica tu dominio abajo</span>
                    <span>Reverso</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="flashcard-controls">
              <button type="button" class="btn btn-secondary btn-sm" id="fc-prev" ${cardIndex === 0 ? 'disabled' : ''}>
                ← Anterior
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="fc-mark-review">
                Marcar por repasar
              </button>
              <button type="button" class="btn btn-primary btn-sm" id="fc-mark-mastered">
                Marcar dominada ✓
              </button>
              <button type="button" class="btn btn-secondary btn-sm" id="fc-next" ${cardIndex >= deck.length - 1 ? 'disabled' : ''}>
                Siguiente →
              </button>
            </div>
          `
          }
        </div>
      `;
    }

    container.innerHTML = `
      <div class="container">
        <div class="page-header">
          <div>
            <span class="page-eyebrow">Módulo 1 · Study</span>
            <h1>Estudio Estructurado y Flashcards</h1>
            <p class="page-subtitle">
              Revisa axiomas, definiciones, teoremas, fórmulas en LaTeX e intuición económica para cada uno de los 8 temas y consolida tu dominio con flashcards interactivas.
            </p>
          </div>
          <div class="tabs" role="tablist" aria-label="Vista de estudio">
            <button type="button" class="tab-btn ${activeTab === 'guide' ? 'active' : ''}" data-tab="guide" role="tab" aria-selected="${activeTab === 'guide'}">
              Guía Académica
            </button>
            <button type="button" class="tab-btn ${activeTab === 'flashcards' ? 'active' : ''}" data-tab="flashcards" role="tab" aria-selected="${activeTab === 'flashcards'}">
              Flashcards (${topicMasteredCount(activeTopicId).mastered}/${topicMasteredCount(activeTopicId).total})
            </button>
          </div>
        </div>

        <div class="study-layout">
          <aside class="topic-sidebar" aria-label="Temas de microeconomía">
            <div class="topic-sidebar-label">8 Temas Académicos</div>
            ${sidebarHTML}
          </aside>
          <section aria-live="polite">${mainViewHTML}</section>
        </div>
      </div>
    `;

    renderMath(container);
    attachEvents(deck);
  }

  function attachEvents(deck) {
    container.querySelectorAll('[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopicId = btn.dataset.topic;
        cardIndex = 0;
        isFlipped = false;
        deckOrder = null;
        render();
      });
    });

    container.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        isFlipped = false;
        render();
      });
    });

    const flipArea = container.querySelector('#flashcard-flip-area');
    if (flipArea) {
      flipArea.addEventListener('click', () => {
        isFlipped = !isFlipped;
        flipArea.classList.toggle('flipped', isFlipped);
      });
      flipArea.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          isFlipped = !isFlipped;
          flipArea.classList.toggle('flipped', isFlipped);
        }
      });
    }

    const filterBtn = container.querySelector('#fc-filter-toggle');
    if (filterBtn) {
      filterBtn.addEventListener('click', () => {
        onlyReview = !onlyReview;
        cardIndex = 0;
        isFlipped = false;
        deckOrder = null;
        render();
      });
    }

    const showAllEmpty = container.querySelector('#fc-show-all-empty');
    if (showAllEmpty) {
      showAllEmpty.addEventListener('click', () => {
        onlyReview = false;
        cardIndex = 0;
        isFlipped = false;
        deckOrder = null;
        render();
      });
    }

    const shuffleBtn = container.querySelector('#fc-shuffle');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', () => {
        const ids = deck.map((c) => c.id);
        for (let i = ids.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [ids[i], ids[j]] = [ids[j], ids[i]];
        }
        deckOrder = ids;
        cardIndex = 0;
        isFlipped = false;
        showToast('Mazo de flashcards barajado.');
        render();
      });
    }

    const prevBtn = container.querySelector('#fc-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (cardIndex > 0) {
          cardIndex -= 1;
          isFlipped = false;
          render();
        }
      });
    }

    const nextBtn = container.querySelector('#fc-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (cardIndex < deck.length - 1) {
          cardIndex += 1;
          isFlipped = false;
          render();
        }
      });
    }

    const reviewBtn = container.querySelector('#fc-mark-review');
    if (reviewBtn && deck[cardIndex]) {
      reviewBtn.addEventListener('click', () => {
        setCardStatus(deck[cardIndex].id, 'review');
        showToast('Tarjeta marcada «Por repasar».');
        if (cardIndex < deck.length - 1) cardIndex += 1;
        isFlipped = false;
        render();
      });
    }

    const masteredBtn = container.querySelector('#fc-mark-mastered');
    if (masteredBtn && deck[cardIndex]) {
      masteredBtn.addEventListener('click', () => {
        setCardStatus(deck[cardIndex].id, 'mastered');
        showToast('Tarjeta marcada como «Dominada».');
        if (!onlyReview && cardIndex < deck.length - 1) cardIndex += 1;
        isFlipped = false;
        render();
      });
    }
  }

  function onKeydown(e) {
    if (activeTab !== 'flashcards') return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    const deck = getDeck();
    if (!deck.length) return;

    if (e.key === 'ArrowRight' && cardIndex < deck.length - 1) {
      cardIndex += 1;
      isFlipped = false;
      render();
    } else if (e.key === 'ArrowLeft' && cardIndex > 0) {
      cardIndex -= 1;
      isFlipped = false;
      render();
    }
  }

  window.addEventListener('keydown', onKeydown);
  render();

  return () => {
    window.removeEventListener('keydown', onKeydown);
  };
}
