/** A fixed shuffle of positions: the odd ones first, then the even ones. Never the right order. */
export function mix(length: number): number[] {
  const all = Array.from({ length }, (_, i) => i);
  return [...all.filter((i) => i % 2 === 1), ...all.filter((i) => i % 2 === 0)];
}
