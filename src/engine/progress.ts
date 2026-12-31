export type Progress = {
  /** Best result of each finished section. */
  sections: Record<string, { correct: number; total: number }>;
  /** Sections finished per day, keyed YYYY-MM-DD. */
  days: Record<string, number>;
};

export const emptyProgress: Progress = { sections: {}, days: {} };

const DAY_MS = 24 * 60 * 60 * 1000;
// The user's calendar day as a UTC timestamp, so daylight saving never skips a day.
const dayOf = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
const keyOf = (day: number) => new Date(day).toISOString().slice(0, 10);
const mondayOf = (day: number) => day - ((new Date(day).getUTCDay() + 6) % 7) * DAY_MS;

export function complete(progress: Progress, id: string, correct: number, total: number, date: Date): Progress {
  const key = keyOf(dayOf(date));
  const best = Math.max(correct, progress.sections[id]?.correct ?? 0);
  return {
    sections: { ...progress.sections, [id]: { correct: best, total } },
    days: { ...progress.days, [key]: (progress.days[key] ?? 0) + 1 },
  };
}

export function stats({ sections, days }: Progress, date: Date) {
  const today = dayOf(date);
  const active = (day: number) => (days[keyOf(day)] ?? 0) > 0;

  // The streak survives until the end of today, even with nothing done yet.
  let streak = 0;
  for (let day = active(today) ? today : today - DAY_MS; active(day); day -= DAY_MS) streak++;

  let best = 0;
  let run = 0;
  let previous = 0;
  for (const key of Object.keys(days).sort()) {
    const day = Date.parse(key);
    run = day - previous === DAY_MS ? run + 1 : 1;
    best = Math.max(best, run);
    previous = day;
  }

  const results = Object.values(sections);
  return {
    streak,
    best,
    activeToday: active(today),
    /** Monday to Sunday of the current week. */
    week: Array.from({ length: 7 }, (_, i) => active(mondayOf(today) + i * DAY_MS)),
    completed: results.length,
    // Repeating a section adds nothing, so XP cannot be farmed.
    xp: results.reduce((sum, result) => sum + 100 + result.correct * 10, 0),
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
