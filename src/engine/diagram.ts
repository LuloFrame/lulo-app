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
export type ClusterView = 'entry' | 'turns' | 'health';

/** Rows of nodes, from the user (top) to the data (bottom). */
export type Diagram = { layers: DiagramNode[][]; links: Link[] };

export function statusFor(load: number): Status {
  return load > 1 ? 'busy' : 'ok';
}

type Cluster = { trafficRps: number; capacityRps: number; servers: number; down?: number[]; view?: ClusterView };

/** Users, an optional balancer and the servers, with the traffic split over the healthy ones. */
export function cluster({ trafficRps, capacityRps, servers, down = [], view }: Cluster): Diagram {
  const healthy = servers - down.length;
  const share = healthy > 0 ? Math.round(trafficRps / healthy) : 0;
  const balanced = servers > 1;

  const nodes: DiagramNode[] = Array.from({ length: servers }, (_, i) => {
    const id = `server-${i + 1}`;
    const label = `Servidor ${i + 1}`;
    if (down.includes(i)) return { id, kind: 'server', label, detail: 'caído', status: 'down', load: 0 };
    const load = share / capacityRps;
    return { id, kind: 'server', label, detail: `${share}/${capacityRps} rps`, status: statusFor(load), load };
  });

  const users: DiagramNode = { id: 'users', kind: 'users', label: 'Usuarios', detail: `${trafficRps} rps` };
  const balancer: DiagramNode = { id: 'balancer', kind: 'balancer', label: 'Balanceador', detail: 'por turnos' };
  const source = balanced ? 'balancer' : 'users';

  // Each view keeps only what it explains, so no two drawings read the same.
  if (view) {
    users.detail = view === 'entry' ? 'tuapp.com' : undefined;
    balancer.detail = { entry: 'una sola puerta', turns: 'por turnos', health: '¿sigues vivo?' }[view];
    nodes.forEach((node, i) => {
      delete node.load;
      if (view === 'entry') Object.assign(node, { detail: undefined, status: undefined });
      if (view === 'turns') node.detail = `${i + 1}ª y ${i + 1 + servers}ª`;
      if (view === 'health') node.detail = node.status === 'down' ? 'no responde' : 'responde ✓';
    });
  }

  return {
    layers: balanced ? [[users], [balancer], nodes] : [[users], nodes],
    links: [
      ...(balanced ? [{ from: 'users', to: 'balancer', label: view ? undefined : `${trafficRps} rps` }] : []),
      ...nodes.map((node, i) => ({
        from: source,
        to: node.id,
        ...(view === 'turns' && { turn: { index: i, of: nodes.length } }),
      })),
    ],
  };
}
