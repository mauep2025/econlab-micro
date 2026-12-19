/**
 * EconLab Micro — Local Storage & Progress Persistence
 * 100% client-side persistence with schema versioning, JSON export/import, and reset.
 */

const STORAGE_KEY = 'econlab_micro_progress_v1';
const SCHEMA_VERSION = 1;

function createDefaultState() {
  return {
    version: SCHEMA_VERSION,
    theme: 'light',
    flashcards: {}, // { [cardId]: 'mastered' | 'review' }
    practice: {
      totalAttempts: 0,
      totalCorrect: 0,
      currentStreak: 0,
      bestStreak: 0,
      byTopic: {}, // { [topicId]: { attempts: number, correct: number } }
      recent: [],  // last 20 attempts { topicId, correct, mode, timestamp }
    },
    updatedAt: null,
  };
}

function safeParse(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

function mergeWithDefaults(raw) {
  const base = createDefaultState();
  if (!raw || typeof raw !== 'object') return base;

  const theme = raw.theme === 'dark' ? 'dark' : 'light';
  const flashcards = raw.flashcards && typeof raw.flashcards === 'object' ? { ...raw.flashcards } : {};

  const p = raw.practice && typeof raw.practice === 'object' ? raw.practice : {};
  const byTopic = p.byTopic && typeof p.byTopic === 'object' ? { ...p.byTopic } : {};
  const recent = Array.isArray(p.recent) ? p.recent.slice(0, 20) : [];

  return {
    version: SCHEMA_VERSION,
    theme,
    flashcards,
    practice: {
      totalAttempts: Number.isFinite(p.totalAttempts) ? p.totalAttempts : 0,
      totalCorrect: Number.isFinite(p.totalCorrect) ? p.totalCorrect : 0,
      currentStreak: Number.isFinite(p.currentStreak) ? p.currentStreak : 0,
      bestStreak: Number.isFinite(p.bestStreak) ? p.bestStreak : 0,
      byTopic,
      recent,
    },
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : null,
  };
}

let stateCache = null;

export function loadState() {
  if (stateCache) return stateCache;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    stateCache = mergeWithDefaults(raw ? safeParse(raw) : null);
  } catch {
    stateCache = createDefaultState();
  }
  return stateCache;
}

export function saveState(nextState) {
  nextState.updatedAt = new Date().toISOString();
  stateCache = nextState;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Storage quota or private browsing restriction — fail gracefully in memory
  }
  window.dispatchEvent(new CustomEvent('econlab:state-change', { detail: nextState }));
  return nextState;
}

export function getTheme() {
  return loadState().theme;
}

export function setTheme(theme) {
  const state = loadState();
  state.theme = theme === 'dark' ? 'dark' : 'light';
  saveState(state);
}

export function getCardStatus(cardId) {
  return loadState().flashcards[cardId] || 'unseen';
}

export function setCardStatus(cardId, status) {
  const state = loadState();
  if (status === 'mastered' || status === 'review') {
    state.flashcards[cardId] = status;
  } else {
    delete state.flashcards[cardId];
  }
  saveState(state);
}

export function recordPracticeResult({ topicId, correct, mode }) {
  const state = loadState();
  const pr = state.practice;
  pr.totalAttempts += 1;
  if (correct) {
    pr.totalCorrect += 1;
    pr.currentStreak += 1;
    if (pr.currentStreak > pr.bestStreak) pr.bestStreak = pr.currentStreak;
  } else {
    pr.currentStreak = 0;
  }

  if (!pr.byTopic[topicId]) {
    pr.byTopic[topicId] = { attempts: 0, correct: 0 };
  }
  pr.byTopic[topicId].attempts += 1;
  if (correct) pr.byTopic[topicId].correct += 1;

  pr.recent.unshift({
    topicId,
    correct: Boolean(correct),
    mode: mode || 'curated',
    timestamp: new Date().toISOString(),
  });
  pr.recent = pr.recent.slice(0, 20);

  saveState(state);
}

export function resetProgress({ keepTheme = true } = {}) {
  const currentTheme = loadState().theme;
  const fresh = createDefaultState();
  if (keepTheme) fresh.theme = currentTheme;
  return saveState(fresh);
}

export function exportProgressJSON() {
  const state = loadState();
  return JSON.stringify(state, null, 2);
}

export function importProgressJSON(jsonText) {
  const parsed = safeParse(jsonText);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('El archivo JSON no tiene un formato válido.');
  }
  if (!parsed.practice && !parsed.flashcards) {
    throw new Error('El archivo JSON no corresponde a un respaldo de EconLab Micro.');
  }
  const merged = mergeWithDefaults(parsed);
  return saveState(merged);
}
