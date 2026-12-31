import assert from 'node:assert/strict';
import { test } from 'node:test';

import { complete, emptyProgress, history, stats } from './progress.ts';

// Thursday 31 December 2026, local time.
const day = (offset: number) => new Date(2026, 11, 31 + offset, 12);
const on = (...offsets: number[]) =>
  offsets.reduce((progress, offset) => complete(progress, 'a', 1, 2, day(offset)), emptyProgress);

test('keeps the best result and counts every run', () => {
  const progress = complete(complete(emptyProgress, 'a', 2, 2, day(0)), 'a', 0, 2, day(0));
  assert.deepEqual(progress.sections.a, { correct: 2, total: 2 });
  assert.equal(progress.days['2026-12-31'], 2);
  assert.equal(stats(progress, day(0)).xp, 120);
});

test('the streak waits until the day is over and breaks after a missed day', () => {
  const progress = on(-5, -4, -3, -1);
  assert.equal(stats(progress, day(0)).streak, 1);
  assert.equal(stats(progress, day(1)).streak, 0);
  assert.equal(stats(progress, day(0)).best, 3);
});

test('marks the current week from Monday, across a new year', () => {
  assert.deepEqual(stats(on(0, 1), day(1)).week, [false, false, false, true, true, false, false]);
  const { lessons, todayIndex } = history(on(0), day(0), 2);
  assert.equal(lessons.length, 14);
  assert.equal(lessons[todayIndex], 1);
});
