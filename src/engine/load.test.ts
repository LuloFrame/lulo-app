import assert from 'node:assert/strict';
import { test } from 'node:test';

import { utilization } from './load.ts';

const server = (healthy: boolean) => ({ capacityRps: 100, healthy });

test('spreads traffic over healthy servers only', () => {
  assert.equal(utilization(100, [server(true), server(true)]), 0.5);
  assert.equal(utilization(100, [server(true), server(false)]), 1);
});

test('no healthy server means unbounded load', () => {
  assert.equal(utilization(1, [server(false)]), Infinity);
  assert.equal(utilization(0, []), 0);
});
