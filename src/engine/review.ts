import { dateKey, type Progress } from './progress.ts';

/** `box` counts spaced right answers in a row; `due` is when to ask again (YYYY-MM-DD). */
export type Review = { box: number; due: string };

/** Days until the next review, by box. */
const INTERVALS = [1, 3, 7, 14, 30];
const FULL_BOX = 3;

const after = (date: Date, days: number) => dateKey(new Date(date.getFullYear(), date.getMonth(), date.getDate() + days));

/** Saves an answer. A right answer moves up only once it is due, so repeating the same day adds nothing. */
export function answered(progress: Progress, key: string, correct: boolean, date: Date): Progress {
  const previous = progress.reviews?.[key];
  if (correct && previous && previous.due > dateKey(date)) return progress;
  const box = correct ? Math.min((previous?.box ?? 0) + 1, INTERVALS.length) : 0;
  const review = { box, due: after(date, INTERVALS[Math.max(box - 1, 0)]) };
  return { ...progress, reviews: { ...progress.reviews, [key]: review } };
}

/** From 0 to 1: how much of these questions is remembered over time. */
export function mastery(keys: string[], { reviews = {} }: Progress): number {
  const score = keys.reduce((sum, key) => sum + Math.min(reviews[key]?.box ?? 0, FULL_BOX), 0);
  return keys.length === 0 ? 0 : score / (keys.length * FULL_BOX);
}
