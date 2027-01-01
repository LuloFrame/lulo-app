import assert from 'node:assert/strict';
import { test } from 'node:test';

import { plan } from './daily.ts';
import { emptyProgress } from './progress.ts';
import { answered, mastery } from './review.ts';

const day = (offset: number) => new Date(2026, 11, 31 + offset, 12);

test('a right answer comes back later each time, a wrong one tomorrow', () => {
  let progress = answered(emptyProgress, 'q', true, day(0));
  assert.deepEqual(progress.reviews?.q, { box: 1, due: '2027-01-01' });
  assert.equal(answered(progress, 'q', true, day(0)), progress);
  progress = answered(progress, 'q', true, day(1));
  assert.deepEqual(progress.reviews?.q, { box: 2, due: '2027-01-04' });
  assert.deepEqual(answered(progress, 'q', false, day(2)).reviews?.q, { box: 0, due: '2027-01-03' });
});

test('mastery grows with spaced right answers', () => {
  const once = answered(emptyProgress, 'a', true, day(0));
  assert.equal(mastery(['a', 'b'], once), 1 / 6);
  assert.equal(mastery([], once), 0);
});

test('the daily questions start with what is due, then what is new', () => {
  const progress = answered(answered(emptyProgress, 'a', false, day(0)), 'b', true, day(0));
  const keys = ['a', 'b', 'c', 'd'];
  const chosen = plan(keys, progress, day(1), 0);
  assert.deepEqual(chosen.slice(0, 2).sort(), ['a', 'b']);
  assert.equal(chosen.length, 3);
  assert.equal(new Set(plan(keys, progress, day(0), 0)).size, 3);
});
