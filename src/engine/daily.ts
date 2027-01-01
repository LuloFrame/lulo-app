/** Positions of the day's questions, spread over the pool; the next day or round starts one further. */
export function pick(poolSize: number, date: Date, round = 0, count = 3): number[] {
  const size = Math.min(count, poolSize);
  if (size === 0) return [];
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  const stride = Math.floor(poolSize / size);
  return Array.from({ length: size }, (_, i) => (day + round + i * stride) % poolSize);
}
