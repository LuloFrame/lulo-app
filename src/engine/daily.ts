import { dateKey, type Progress } from './progress.ts';

/** Positions of the day's questions, spread over the pool; the next day or round starts one further. */
export function pick(poolSize: number, date: Date, round = 0, count = 3): number[] {
  const size = Math.min(count, poolSize);
  if (size <= 0) return [];
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  const stride = Math.floor(poolSize / size);
  return Array.from({ length: size }, (_, i) => (day + round + i * stride) % poolSize);
}

/** The day's questions: first the ones due for review, then new ones, then the rest. */
export function plan(keys: string[], { reviews = {} }: Progress, date: Date, round: number, count = 3): string[] {
  const today = dateKey(date);
  const due = keys.filter((key) => reviews[key] && reviews[key].due <= today);
  const chosen = due.sort((a, b) => reviews[a].due.localeCompare(reviews[b].due)).slice(0, count);
  const unseen = keys.filter((key) => !reviews[key]);
  const later = keys.filter((key) => reviews[key] && reviews[key].due > today);
  for (const group of [unseen, later]) {
    chosen.push(...pick(group.length, date, round, count - chosen.length).map((i) => group[i]));
  }
  return chosen;
}
