import assert from 'node:assert/strict';
import { test } from 'node:test';

import { mix } from './order.ts';

test('mix keeps every position once and never leaves them in order', () => {
  for (let length = 2; length <= 6; length++) {
    const mixed = mix(length);
    assert.deepEqual([...mixed].sort(), Array.from({ length }, (_, i) => i));
    assert.notDeepEqual(mixed, [...mixed].sort());
  }
});
