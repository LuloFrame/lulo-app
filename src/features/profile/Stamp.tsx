import Svg, { Circle, Line, Rect } from 'react-native-svg';

import type { Level } from '@/features/profile/levels';
import { colors } from '@/ui/theme';

const WIDTH = 100;
const HEIGHT = 128;
const steps = (length: number) => Array.from({ length: length / 10 + 1 }, (_, i) => i * 10);

/** A postage stamp. Its perforation is painted with the color behind it, `edge`. */
export function Stamp({ level, size = 96, edge }: { level: Level; size?: number; edge: string }) {
  const holes = [
    ...steps(WIDTH).flatMap((x) => [[x, 0], [x, HEIGHT]]),
    ...steps(120).flatMap((y) => [[0, y + 4], [WIDTH, y + 4]]),
  ];

  return (
    <Svg width={size} height={(size * HEIGHT) / WIDTH} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
      <Rect width={WIDTH} height={HEIGHT} fill={colors.paper} />
      <Rect x={9} y={9} width={82} height={110} fill="none" stroke={level.color} strokeWidth={1.5} />
      {level.links.map(([from, to]) => (
        <Line
          key={`${from}-${to}`}
          x1={level.nodes[from][0]}
          y1={level.nodes[from][1] + 14}
          x2={level.nodes[to][0]}
          y2={level.nodes[to][1] + 14}
          stroke={level.color}
          strokeWidth={1.5}
        />
      ))}
      {level.nodes.map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y + 14} r={7} fill={colors.bg} stroke={level.color} strokeWidth={2} />
      ))}
      {holes.map(([x, y]) => (
        <Circle key={`${x}-${y}`} cx={x} cy={y} r={3.5} fill={edge} />
      ))}
    </Svg>
  );
}
