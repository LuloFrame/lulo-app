import assert from 'node:assert/strict';
import { test } from 'node:test';

import { pick } from './daily.ts';

const today = new Date(2026, 11, 31, 12);

test('picks different questions, the same all day', () => {
  const chosen = pick(20, today);
  assert.equal(new Set(chosen).size, 3);
  assert.deepEqual(pick(20, new Date(2026, 11, 31, 23)), chosen);
});

test('changes with the day and the round, and copes with a small pool', () => {
  assert.notDeepEqual(pick(20, new Date(2027, 0, 1)), pick(20, today));
  assert.notDeepEqual(pick(20, today, 1), pick(20, today));
  assert.equal(pick(2, today).length, 2);
  assert.deepEqual(pick(0, today), []);
});
