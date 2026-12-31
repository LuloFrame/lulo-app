import assert from 'node:assert/strict';
import { test } from 'node:test';

import { c4, cluster } from './diagram.ts';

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

test('weights give bigger servers more of the traffic', () => {
  const base = { trafficRps: 360, capacityRps: 100, servers: 3, capacities: [200, 100, 100] };
  assert.deepEqual(servers(cluster(base)).map((node) => node.status), ['ok', 'busy', 'busy']);
  assert.deepEqual(servers(cluster({ ...base, weighted: true })).map((node) => node.detail), ['180/200 rps', '90/100 rps', '90/100 rps']);
});

test('least connections points at the least busy server', () => {
  const drawing = cluster({ trafficRps: 180, capacityRps: 100, servers: 3, view: 'connections', connections: [12, 3, 9] });
  assert.deepEqual(servers(drawing).map((node) => node.detail), ['12 en curso', '3: la próxima', '9 en curso']);
});

test('the weights view is drawn with the weighted split', () => {
  const drawing = cluster({ trafficRps: 360, capacityRps: 100, servers: 3, capacities: [200, 100, 100], view: 'weights' });
  assert.deepEqual(servers(drawing).map((node) => node.status), ['ok', 'ok', 'ok']);
});

test('taking turns without health checks still sends requests to a fallen server', () => {
  const drawing = cluster({ trafficRps: 180, capacityRps: 100, servers: 3, down: [2], view: 'turns' });
  assert.equal(servers(drawing)[2].detail, 'da error');
  assert.ok(drawing.links.find((link) => link.to === 'server-3')?.turn);
});

test('a shared store adds one place every server reads', () => {
  const base = { trafficRps: 180, capacityRps: 100, servers: 3 };
  assert.equal(servers(cluster({ ...base, view: 'local-session' }))[1].detail, 'no te conoce');
  const shared = cluster({ ...base, view: 'shared-session' });
  assert.equal(shared.layers.length, 4);
  assert.equal(shared.links.filter((link) => link.to === 'sessions').length, 3);
});

test('a C4 drawing keeps its boxes still and shows what each is built with', () => {
  const diagram = c4({
    rows: [[{ id: 'api', icon: 'server', name: 'API', tech: 'Node.js' }]],
    arrows: [],
  });
  assert.equal(diagram.still, true);
  assert.equal(diagram.layers[0][0].detail, '[Node.js]');
});
