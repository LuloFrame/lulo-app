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

test('each view explains one thing', () => {
  const base = { trafficRps: 270, capacityRps: 100, servers: 3 };
  assert.deepEqual(servers(cluster({ ...base, view: 'turns' })).map((node) => node.detail), ['1ª y 4ª', '2ª y 5ª', '3ª y 6ª']);
  assert.equal(servers(cluster({ ...base, view: 'entry' }))[0].status, undefined);
  assert.equal(servers(cluster({ ...base, view: 'health', down: [2] }))[2].detail, 'no responde');
});
