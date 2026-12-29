import assert from 'node:assert/strict';
import { test } from 'node:test';

import { intensity, toWeeks } from './activity.ts';

test('shades a day by how many lessons it has', () => {
  assert.deepEqual([0, 1, 3, 5, 9].map(intensity), [0, 1, 2, 3, 4]);
});

test('groups days into weeks', () => {
  assert.deepEqual(toWeeks([1, 2, 3, 4, 5, 6, 7, 8]), [[1, 2, 3, 4, 5, 6, 7], [8]]);
});
