export type Server = { capacityRps: number; healthy: boolean };

/** Share of the healthy capacity in use. Above 1 means requests start to queue. */
export function utilization(trafficRps: number, servers: Server[]): number {
  const capacity = servers.reduce((sum, s) => (s.healthy ? sum + s.capacityRps : sum), 0);
  if (capacity === 0) return trafficRps > 0 ? Infinity : 0;
  return trafficRps / capacity;
}
