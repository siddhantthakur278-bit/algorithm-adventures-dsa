// FSRS-5 Automated Mistake Flashcard Engine (Pod 9 Integration)
// Converts missed quizzes or failed coding labs into adaptive spaced-repetition cards
import { fsrsNext } from '../os/engine';
import type { FsrsRating } from '../os/types';

export interface FsrsMistakeCard {
  id: string;
  subjectId: string;
  topic: string;
  prompt: string;
  answer: string;
  codeSnippet?: string;
  stability: number;
  difficulty: number;
  nextReviewAt: string;
  createdAt: string;
  reviewCount: number;
}

const STORAGE_KEY_FSRS_MISTAKES = 'ada_fsrs_mistake_deck_v1';

export function loadFsrsMistakeDeck(): FsrsMistakeCard[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY_FSRS_MISTAKES) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveFsrsMistakeDeck(deck: FsrsMistakeCard[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_FSRS_MISTAKES, JSON.stringify(deck));
    window.dispatchEvent(new Event('storage'));
  } catch {}
}

export function recordLearningMistake(input: {
  id: string;
  subjectId: string;
  topic: string;
  prompt: string;
  answer: string;
  codeSnippet?: string;
}): FsrsMistakeCard[] {
  const deck = loadFsrsMistakeDeck();
  const idx = deck.findIndex((c) => c.id === input.id);
  const now = new Date().toISOString();

  if (idx >= 0) {
    // Missed again -> FSRS Rating 1 (Again)
    const updated = fsrsNext(
      { stability: deck[idx].stability, difficulty: deck[idx].difficulty, elapsedDays: 0 },
      1
    );
    deck[idx] = {
      ...deck[idx],
      stability: updated.stability,
      difficulty: updated.difficulty,
      nextReviewAt: new Date(Date.now() + updated.nextIntervalDays * 86400000).toISOString(),
    };
  } else {
    deck.unshift({
      id: input.id,
      subjectId: input.subjectId,
      topic: input.topic,
      prompt: input.prompt,
      answer: input.answer,
      codeSnippet: input.codeSnippet,
      stability: 1.0,
      difficulty: 5.5,
      nextReviewAt: now,
      createdAt: now,
      reviewCount: 0,
    });
  }

  saveFsrsMistakeDeck(deck);
  return deck;
}

export function reviewFsrsMistakeCard(cardId: string, rating: FsrsRating): FsrsMistakeCard[] {
  const deck = loadFsrsMistakeDeck();
  const next = deck.map((c) => {
    if (c.id !== cardId) return c;
    const elapsedDays = Math.max(
      0,
      (Date.now() - new Date(c.createdAt).getTime()) / 86400000
    );
    const calc = fsrsNext(
      { stability: c.stability, difficulty: c.difficulty, elapsedDays },
      rating
    );
    return {
      ...c,
      stability: calc.stability,
      difficulty: calc.difficulty,
      reviewCount: c.reviewCount + 1,
      nextReviewAt: new Date(Date.now() + calc.nextIntervalDays * 86400000).toISOString(),
    };
  });
  saveFsrsMistakeDeck(next);
  return next;
}
