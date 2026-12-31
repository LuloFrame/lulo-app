import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  type SharedValue,
  useAnimatedProps,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Path, Rect, Text as SvgText } from 'react-native-svg';

import type { Diagram as Spec, DiagramNode, NodeKind, Status } from '@/engine/diagram';
import { colors, fonts } from '@/ui/theme';

const WIDTH = 360;
const NODE_HEIGHT = 70;
const ROW_GAP = 32;
const GAP = 8;

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

type Curve = { x1: number; y1: number; x2: number; y2: number };

/** A request travelling down a link; `phase` spreads several along the same curve. */
function Packet({ curve, phase, clock, color }: { curve: Curve; phase: number; clock: SharedValue<number>; color: string }) {
  const animatedProps = useAnimatedProps(() => {
    const { x1, y1, x2, y2 } = curve;
    const bend = (y2 - y1) / 2;
    const t = (clock.value + phase) % 1;
    const u = 1 - t;
    return {
      cx: (u * u * u + 3 * u * u * t) * x1 + (3 * u * t * t + t * t * t) * x2,
      cy: u * u * u * y1 + 3 * u * u * t * (y1 + bend) + 3 * u * t * t * (y2 - bend) + t * t * t * y2,
    };
  });
  return <AnimatedCircle r={3.5} fill={color} animatedProps={animatedProps} />;
}

/** The one request of a round robin: visible only during its link's turn. */
function TurnPacket({ curve, turn, clock, color }: { curve: Curve; turn: { index: number; of: number }; clock: SharedValue<number>; color: string }) {
  const animatedProps = useAnimatedProps(() => {
    const { x1, y1, x2, y2 } = curve;
    const bend = (y2 - y1) / 2;
    const step = clock.value * turn.of - turn.index;
    const active = step >= 0 && step < 1;
    const t = active ? step : 0;
    const u = 1 - t;
    return {
      cx: (u * u * u + 3 * u * u * t) * x1 + (3 * u * t * t + t * t * t) * x2,
      cy: u * u * u * y1 + 3 * u * u * t * (y1 + bend) + 3 * u * t * t * (y2 - bend) + t * t * t * y2,
      opacity: active ? 1 : 0,
    };
  });
  return <AnimatedCircle r={6} fill={color} animatedProps={animatedProps} />;
}

function LoadBar({ x, y, width, color }: { x: number; y: number; width: number; color: string }) {
  const animatedProps = useAnimatedProps(() => ({ width: withTiming(width, { duration: 450 }) }));
  return <AnimatedRect x={x} y={y} height={4} rx={2} fill={color} animatedProps={animatedProps} />;
}

const STATUS: Record<Status, string> = { ok: colors.good, busy: colors.warn, down: colors.bad };
const KIND: Record<NodeKind, string> = {
  users: colors.ink,
  cdn: colors.mastery,
  balancer: colors.accent,
  server: colors.accent,
  cache: colors.warn,
  database: colors.mastery,
  queue: colors.muted,
};

/** 24x24 line icons, one per kind of node. */
function Icon({ kind, color }: { kind: NodeKind; color: string }) {
  const line = { stroke: color, strokeWidth: 1.6, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  switch (kind) {
    case 'users':
      return (
        <G {...line}>
          <Circle cx={9} cy={8} r={3.5} />
          <Path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c1.8.9 3 2.9 3 5.5" />
        </G>
      );
    case 'balancer':
      return <Path {...line} d="M12 3v6M12 9L5 16M12 9l7 7M12 9v12M3 14v4h4M21 14v4h-4M10 19l2 2 2-2" />;
    case 'server':
      return (
        <G {...line}>
          <Rect x={4} y={3} width={16} height={7} rx={2} />
          <Rect x={4} y={14} width={16} height={7} rx={2} />
          <Path d="M8 6.5h.01M8 17.5h.01M12 6.5h5M12 17.5h5" />
        </G>
      );
    case 'database':
      return (
        <G {...line}>
          <Ellipse cx={12} cy={5.5} rx={8} ry={3} />
          <Path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
        </G>
      );
    case 'cache':
      return <Path {...line} d="M13 3L5 13.5h6L10 21l9-11h-6z" />;
    case 'cdn':
      return (
        <G {...line}>
          <Circle cx={12} cy={12} r={9} />
          <Path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
        </G>
      );
    case 'queue':
      return <Path {...line} d="M3 7h5v10H3zM10 7h5v10h-5zM17 7h4v10h-4z" />;
  }
}

type Box = DiagramNode & { x: number; y: number; width: number };

function layout({ layers }: Spec): Box[] {
  return layers.flatMap((layer, row) => {
    const width = Math.min(150, (WIDTH - GAP * (layer.length + 1)) / layer.length);
    const left = (WIDTH - width * layer.length - GAP * (layer.length - 1)) / 2;
    return layer.map((node, i) => ({ ...node, width, x: left + i * (width + GAP), y: 4 + row * (NODE_HEIGHT + ROW_GAP) }));
  });
}

function Node({ node }: { node: Box }) {
  const color = node.status ? STATUS[node.status] : KIND[node.kind];
  const middle = node.x + node.width / 2;
  return (
    <G opacity={node.status === 'down' ? 0.65 : 1}>
      <Rect
        x={node.x}
        y={node.y}
        width={node.width}
        height={NODE_HEIGHT}
        rx={16}
        fill={colors.surface}
        stroke={color}
        strokeWidth={node.status && node.status !== 'ok' ? 2 : 1}
        strokeDasharray={node.status === 'down' ? '5 4' : undefined}
      />
      <G x={middle - 12} y={node.y + 7}>
        <Icon kind={node.kind} color={color} />
      </G>
      <SvgText x={middle} y={node.y + 43} fill={colors.ink} fontSize={11.5} fontFamily={fonts.semibold} textAnchor="middle">
        {node.label}
      </SvgText>
      {node.detail && (
        <SvgText x={middle} y={node.y + 56} fill={node.status ? color : colors.muted} fontSize={10} fontFamily={fonts.mono} textAnchor="middle">
          {node.detail}
        </SvgText>
      )}
      {node.load !== undefined && (
        <>
          <Rect x={node.x + 10} y={node.y + 61} width={node.width - 20} height={4} rx={2} fill={colors.raised} />
          <LoadBar x={node.x + 10} y={node.y + 61} width={(node.width - 20) * Math.min(node.load, 1)} color={color} />
        </>
      )}
    </G>
  );
}

function Frame({ frame: { label, from, to } }: { frame: NonNullable<Spec['frame']> }) {
  const y = 4 + from * (NODE_HEIGHT + ROW_GAP) - 18;
  const height = (to - from) * (NODE_HEIGHT + ROW_GAP) + NODE_HEIGHT + 26;
  return (
    <G>
      <Rect x={2} y={y} width={WIDTH - 4} height={height} rx={18} fill="none" stroke={colors.paper} strokeDasharray="6 5" />
      <SvgText x={14} y={y + 14} fill={colors.muted} fontSize={10} fontFamily={fonts.mono}>
        {label}
      </SvgText>
    </G>
  );
}

export function Diagram({ diagram, description }: { diagram: Spec; description: string }) {
  const boxes = layout(diagram);
  const byId = new Map(boxes.map((box) => [box.id, box]));
  const height = diagram.layers.length * (NODE_HEIGHT + ROW_GAP) - ROW_GAP + 8;
  const clock = useSharedValue(0);
  const turns = diagram.links.find((link) => link.turn)?.turn?.of;
  const duration = turns ? turns * 900 : 1600;
  useEffect(() => {
    clock.value = 0;
    clock.value = withRepeat(withTiming(1, { duration, easing: Easing.linear }), -1);
  }, [clock, duration]);

  return (
    <View accessible accessibilityRole="image" accessibilityLabel={description} style={{ width: '100%', aspectRatio: WIDTH / height }}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${WIDTH} ${height}`}>
        {diagram.frame && <Frame frame={diagram.frame} />}
        {diagram.links.map((link) => {
          const from = byId.get(link.from);
          const to = byId.get(link.to);
          if (!from || !to) return null;
          if (from.y === to.y) {
            // Neighbors in the same row, such as replication between databases.
            const y = from.y + NODE_HEIGHT / 2;
            const start = from.x + from.width;
            return (
              <G key={`${link.from}-${link.to}`}>
                <Path d={`M${start} ${y}L${to.x - 4} ${y}`} stroke={colors.muted} strokeWidth={1.8} />
                <Path d={`M${to.x - 6} ${y - 4}L${to.x} ${y}L${to.x - 6} ${y + 4}Z`} fill={colors.muted} />
              </G>
            );
          }
          const x1 = from.x + from.width / 2;
          const x2 = to.x + to.width / 2;
          const y1 = from.y + NODE_HEIGHT;
          const y2 = to.y;
          const color = to.status ? STATUS[to.status] : colors.muted;
          const bend = (y2 - y1) / 2;
          // A model's curves are nearly flat halfway, so a label sits by the upright end
          // farther from the middle, on the outer side. Two labels then never collide.
          const atTarget = Math.abs(x2 - WIDTH / 2) >= Math.abs(x1 - WIDTH / 2);
          const straight = !diagram.still || x1 === x2;
          const end = atTarget ? x2 : x1;
          const leftSide = !straight && end < WIDTH / 2;
          const labelX = (straight ? (x1 + x2) / 2 : end) + (leftSide ? -9 : 9);
          const labelY = straight ? y1 + bend + 3 : atTarget ? y2 - 8 : y1 + 13;
          return (
            <G key={`${link.from}-${link.to}`} opacity={to.status === 'down' ? 0.45 : 1}>
              <Path
                d={`M${x1} ${y1} C${x1} ${y1 + bend} ${x2} ${y2 - bend} ${x2} ${y2 - 5}`}
                stroke={color}
                strokeWidth={1.8}
                strokeDasharray={to.status === 'down' ? '4 5' : undefined}
                fill="none"
              />
              <Path d={`M${x2 - 5} ${y2 - 8}L${x2} ${y2 - 1}L${x2 + 5} ${y2 - 8}Z`} fill={color} />
              {link.turn && <TurnPacket curve={{ x1, y1, x2, y2: y2 - 5 }} turn={link.turn} clock={clock} color={color} />}
              {!turns && !diagram.still && to.status !== 'down' &&
                (to.status === 'busy' ? [0, 0.25, 0.5, 0.75] : [0, 0.5]).map((phase) => (
                  <Packet key={phase} curve={{ x1, y1, x2, y2: y2 - 5 }} phase={phase} clock={clock} color={color} />
                ))}
              {link.label && (
                <SvgText x={labelX} y={labelY} fill={colors.muted} fontSize={10} fontFamily={fonts.mono} textAnchor={leftSide ? 'end' : 'start'}>
                  {link.label}
                </SvgText>
              )}
            </G>
          );
        })}
        {boxes.map((node) => (
          <Node key={node.id} node={node} />
        ))}
      </Svg>
    </View>
  );
}
