import assert from 'node:assert/strict';
import { test } from 'node:test';

import { cluster } from './diagram.ts';

const servers = (diagram: ReturnType<typeof cluster>) => diagram.layers.at(-1)!;

test('one server takes all the traffic and overloads', () => {
  const diagram = cluster({ trafficRps: 300, capacityRps: 100, servers: 1 });
  assert.equal(diagram.layers.length, 2);
  assert.equal(servers(diagram)[0].status, 'busy');
});

test('a fallen server passes its share to the others', () => {
  const diagram = cluster({ trafficRps: 300, capacityRps: 100, servers: 3, down: [2] });
  assert.deepEqual(
    servers(diagram).map((node) => [node.status, node.load]),
    [['busy', 1.5], ['busy', 1.5], ['down', 0]],
  );
});
