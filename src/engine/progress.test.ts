import assert from 'node:assert/strict';
import { test } from 'node:test';

import { complete, completeDaily, emptyProgress, history, stats } from './progress.ts';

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

test('two missed days in a week keep the streak and a third breaks it', () => {
  const progress = on(-5, -4, -3, -1);
  assert.equal(stats(progress, day(0)).streak, 4);
  assert.equal(stats(progress, day(0)).graceLeft, 1);
  assert.equal(stats(progress, day(1)).streak, 4);
  assert.equal(stats(progress, day(2)).streak, 0);
  assert.equal(stats(progress, day(2)).best, 4);
});

test('a missed day is forgiven again a week later', () => {
  assert.equal(stats(on(-12, -10, -9, -8, -7, -6, -5, -4, -2, 0), day(0)).streak, 10);
});

test('the daily challenge counts for the streak and gives XP once a day', () => {
  const progress = completeDaily(completeDaily(emptyProgress, day(0)), day(0));
  assert.equal(stats(progress, day(0)).streak, 1);
  assert.equal(stats(progress, day(0)).xp, 20);
  assert.equal(stats(progress, day(0)).challengeToday, true);
});

test('marks the current week from Monday, across a new year', () => {
  assert.deepEqual(stats(on(0, 1), day(1)).week, [false, false, false, true, true, false, false]);
  const { lessons, todayIndex } = history(on(0), day(0), 2);
  assert.equal(lessons.length, 14);
  assert.equal(lessons[todayIndex], 1);
});
