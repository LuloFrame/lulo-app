export type NodeKind = 'users' | 'cdn' | 'balancer' | 'server' | 'cache' | 'database' | 'queue';
export type Status = 'ok' | 'busy' | 'down';

export type DiagramNode = {
  id: string;
  kind: NodeKind;
  label: string;
  detail?: string;
  status?: Status;
  /** Share of capacity in use; above 1 is overloaded. */
  load?: number;
};

/** `turn` makes a link take requests one at a time, in order. */
export type Link = { from: string; to: string; label?: string; turn?: { index: number; of: number } };

/** What a drawing of a cluster is explaining. Without a view it shows load. */
export type ClusterView = 'entry' | 'turns' | 'health' | 'weights' | 'connections' | 'local-session' | 'shared-session';

/** Rows of nodes, from the user (top) to the data (bottom). */
export type Diagram = {
  layers: DiagramNode[][];
  links: Link[];
  /** A model to read, not traffic: no moving requests. */
  still?: boolean;
  /** A box around rows `from` to `to`. */
  frame?: { label: string; from: number; to: number };
};

type Model = {
  rows: { id: string; icon: NodeKind; name: string; tech: string; down?: boolean }[][];
  arrows: Link[];
  frame?: Diagram['frame'];
};

/** A C4 drawing: every box says what it is built with, every arrow what it does. */
export function c4({ rows, arrows, frame }: Model): Diagram {
  return {
    layers: rows.map((row) => row.map(({ id, icon, name, tech, down }) => ({ id, kind: icon, label: name, detail: `[${tech}]`, ...(down && { status: 'down' as const }) }))),
    links: arrows,
    frame,
    still: true,
  };
}

export function statusFor(load: number): Status {
  return load > 1 ? 'busy' : 'ok';
}

type Cluster = {
  trafficRps: number;
  capacityRps: number;
  servers: number;
  down?: number[];
  view?: ClusterView;
  /** One value per server, for servers of different sizes. */
  capacities?: number[];
  /** Traffic follows each server's size instead of being split evenly. */
  weighted?: boolean;
  /** Requests each server is handling right now. */
  connections?: number[];
};

/** Users, an optional balancer and the servers, with the traffic split over the healthy ones. */
export function cluster({
  trafficRps,
  capacityRps,
  servers,
  down = [],
  view,
  capacities,
  weighted,
  connections,
}: Cluster): Diagram {
  const healthy = servers - down.length;
  const capacityOf = (i: number) => capacities?.[i] ?? capacityRps;
  const alive = Array.from({ length: servers }, (_, i) => i).filter((i) => !down.includes(i));
  const total = alive.reduce((sum, i) => sum + capacityOf(i), 0);
  const shareOf = (i: number) =>
    healthy > 0 ? Math.round(weighted || view === 'weights' ? (trafficRps * capacityOf(i)) / total : trafficRps / healthy) : 0;
  const balanced = servers > 1;

  const nodes: DiagramNode[] = Array.from({ length: servers }, (_, i) => {
    const id = `server-${i + 1}`;
    const label = `Servidor ${i + 1}`;
    if (down.includes(i)) return { id, kind: 'server', label, detail: 'caído', status: 'down', load: 0 };
    const load = shareOf(i) / capacityOf(i);
    return { id, kind: 'server', label, detail: `${shareOf(i)}/${capacityOf(i)} rps`, status: statusFor(load), load };
  });

  const users: DiagramNode = { id: 'users', kind: 'users', label: 'Usuarios', detail: `${trafficRps} rps` };
  const balancer: DiagramNode = { id: 'balancer', kind: 'balancer', label: 'Balanceador', detail: weighted ? 'con pesos' : 'por turnos' };
  const source = balanced ? 'balancer' : 'users';

  // Each view keeps only what it explains, so no two drawings read the same.
  if (view) {
    users.detail = view === 'entry' ? 'tuapp.com' : undefined;
    balancer.detail = {
      entry: 'una sola puerta',
      turns: 'por turnos',
      health: '¿sigues vivo?',
      weights: 'con pesos',
      connections: 'menos conexiones',
      'local-session': 'por turnos',
      'shared-session': 'por turnos',
    }[view];
    nodes.forEach((node, i) => {
      delete node.load;
      if (view === 'entry') Object.assign(node, { detail: undefined, status: undefined });
      if (view === 'turns') node.detail = node.status === 'down' ? 'da error' : `${i + 1}ª y ${i + 1 + servers}ª`;
      if (view === 'health') node.detail = node.status === 'down' ? 'no responde' : 'responde ✓';
      if (view === 'weights') node.detail = `peso ${Math.round(capacityOf(i) / capacityRps)}`;
    });
  }
  // Least connections sends the next request to the least busy server.
  if (view === 'connections' && connections) {
    const idlest = connections.indexOf(Math.min(...connections));
    nodes.forEach((node, i) => {
      node.detail = i === idlest ? `${connections[i]}: la próxima` : `${connections[i]} en curso`;
    });
  }

  // You logged in on server 1 and your next request lands on server 2.
  if (view === 'local-session') {
    nodes.forEach((node, i) => {
      node.detail = ['tiene tu sesión', 'no te conoce'][i];
      node.status = i === 1 ? 'busy' : undefined;
    });
  }
  const store: DiagramNode[] = [];
  if (view === 'shared-session') {
    store.push({ id: 'sessions', kind: 'database', label: 'Sesiones', detail: 'tu sesión', status: 'ok' });
    nodes.forEach((node, i) => (node.detail = i === 1 ? 'la consulta ✓' : undefined));
  }
  const rows = balanced ? [[users], [balancer], nodes] : [[users], nodes];

  return {
    layers: store.length ? [...rows, store] : rows,
    links: [
      ...store.flatMap((to) => nodes.map((node) => ({ from: node.id, to: to.id }))),
      ...(balanced ? [{ from: 'users', to: 'balancer', label: view ? undefined : `${trafficRps} rps` }] : []),
      ...nodes.map((node, i) => ({
        from: source,
        to: node.id,
        ...(view === 'turns' && { turn: { index: i, of: nodes.length } }),
      })),
    ],
  };
}
