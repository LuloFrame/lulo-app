/** Shade of a day in the activity grid, from 0 (nothing) to 4. */
export function intensity(lessons: number): 0 | 1 | 2 | 3 | 4 {
  if (lessons <= 0) return 0;
  if (lessons === 1) return 1;
  if (lessons <= 3) return 2;
  if (lessons <= 5) return 3;
  return 4;
}

/** Splits consecutive days into columns of seven, oldest first. */
export function toWeeks<T>(days: T[]): T[][] {
  return Array.from({ length: Math.ceil(days.length / 7) }, (_, i) => days.slice(i * 7, i * 7 + 7));
}
