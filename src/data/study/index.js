/**
 * EconLab Micro — Unified Study Content Index (8 Topics, 56 Flashcards)
 */

import { FOUNDATIONS_STUDY } from './foundations.js';
import { OPTIMIZATION_STUDY } from './optimization.js';
import { SLUTSKY_WELFARE_STUDY } from './slutskyWelfare.js';
import { REVEALED_AND_FORMS_STUDY } from './revealedAndForms.js';
import { TOPICS } from '../topics.js';

export const STUDY_BY_TOPIC = {
  ...FOUNDATIONS_STUDY,
  ...OPTIMIZATION_STUDY,
  ...SLUTSKY_WELFARE_STUDY,
  ...REVEALED_AND_FORMS_STUDY,
};

export const ALL_FLASHCARDS = TOPICS.flatMap((topic) => {
  const entry = STUDY_BY_TOPIC[topic.id];
  if (!entry) return [];
  return entry.flashcards.map((card) => ({
    ...card,
    topicId: topic.id,
    topicTitle: topic.shortTitle,
  }));
});

export function getFlashcardsByTopic(topicId) {
  if (!topicId || topicId === 'all') return ALL_FLASHCARDS;
  return ALL_FLASHCARDS.filter((c) => c.topicId === topicId);
}
