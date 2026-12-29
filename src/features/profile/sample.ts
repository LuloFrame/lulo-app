// Sample data until progress is stored on the phone.
export const sampleProfile = {
  name: 'Ada Torres',
  handle: '@adatorres',
  role: 'Desarrolladora backend',
  level: 3,
  coursesCompleted: 6,
  streakDays: 42,
  bestStreakDays: 58,
  /** Monday to Sunday: whether a lesson was completed. */
  week: [true, true, true, true, true, true, false],
  xp: 12480,
};

/**
 * Lessons per day for 16 weeks ending on Sunday 2026-12-27 (today, still pending).
 * The 42 days before it are all active, matching `streakDays`.
 */
export const sampleActivity = {
  firstDay: Date.UTC(2026, 8, 7),
  lessons: Array.from({ length: 112 }, (_, i) => {
    if (i === 111 || i === 68) return 0;
    const value = (i * 7 + (i % 5) * 3) % 7;
    return i > 68 ? value + 1 : value;
  }),
};
