export type Progress = {
  /** Best result of each finished section. */
  sections: Record<string, { correct: number; total: number }>;
  /** Sections finished per day, keyed YYYY-MM-DD. */
  days: Record<string, number>;
  /** Rounds of the daily challenge per day. Missing in progress saved before it existed. */
  challenges?: Record<string, number>;
  /** Spaced repetition of each question, keyed by its prompt. */
  reviews?: Record<string, { box: number; due: string }>;
};

export const emptyProgress: Progress = { sections: {}, days: {} };

const DAY_MS = 24 * 60 * 60 * 1000;
/** Missed days a week that do not break the streak. */
export const GRACE_DAYS = 2;
// The user's calendar day as a UTC timestamp, so daylight saving never skips a day.
const dayOf = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
const keyOf = (day: number) => new Date(day).toISOString().slice(0, 10);
/** The user's calendar day as YYYY-MM-DD. */
export const dateKey = (date: Date) => keyOf(dayOf(date));
const mondayOf = (day: number) => day - ((new Date(day).getUTCDay() + 6) % 7) * DAY_MS;

export function complete(progress: Progress, id: string, correct: number, total: number, date: Date): Progress {
  const key = keyOf(dayOf(date));
  const best = Math.max(correct, progress.sections[id]?.correct ?? 0);
  return {
    ...progress,
    sections: { ...progress.sections, [id]: { correct: best, total } },
    days: { ...progress.days, [key]: (progress.days[key] ?? 0) + 1 },
  };
}

export function completeDaily(progress: Progress, date: Date): Progress {
  const key = keyOf(dayOf(date));
  return {
    ...progress,
    days: { ...progress.days, [key]: (progress.days[key] ?? 0) + 1 },
    challenges: { ...progress.challenges, [key]: (progress.challenges?.[key] ?? 0) + 1 },
  };
}

export function stats({ sections, days, challenges = {} }: Progress, date: Date) {
  const today = dayOf(date);
  const active = (day: number) => (days[keyOf(day)] ?? 0) > 0;

  // Walk from the first active day. Up to GRACE_DAYS missed days in any week are forgiven;
  // one more breaks the run. Today is not missed until it ends.
  const first = Math.min(today, ...Object.keys(days).map((key) => Date.parse(key)));
  let streak = 0;
  let best = 0;
  let missed: number[] = [];
  for (let day = first; day <= today; day += DAY_MS) {
    missed = missed.filter((other) => day - other < 7 * DAY_MS);
    if (active(day)) best = Math.max(best, ++streak);
    else if (day < today && missed.push(day) > GRACE_DAYS) streak = 0;
  }

  const results = Object.values(sections);
  return {
    streak,
    best,
    graceLeft: Math.max(0, GRACE_DAYS - missed.length),
    activeToday: active(today),
    /** Monday to Sunday of the current week. */
    week: Array.from({ length: 7 }, (_, i) => active(mondayOf(today) + i * DAY_MS)),
    completed: results.length,
    challengeToday: (challenges[keyOf(today)] ?? 0) > 0,
    // Repeating a section or a challenge the same day adds nothing, so XP cannot be farmed.
    xp: results.reduce((sum, result) => sum + 100 + result.correct * 10, 0) + Object.keys(challenges).length * 20,
  };
}

/** Whole weeks of lessons per day, ending with the current one. */
export function history({ days }: Progress, date: Date, weeks = 16) {
  const today = dayOf(date);
  const firstDay = mondayOf(today) - (weeks - 1) * 7 * DAY_MS;
  return {
    firstDay,
    todayIndex: (today - firstDay) / DAY_MS,
    lessons: Array.from({ length: weeks * 7 }, (_, i) => days[keyOf(firstDay + i * DAY_MS)] ?? 0),
  };
}
