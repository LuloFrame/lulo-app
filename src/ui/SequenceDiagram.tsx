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
import Svg, { Circle, G, Line, Path, Rect, Text as SvgText } from 'react-native-svg';

import { colors, fonts } from '@/ui/theme';

const WIDTH = 360;
const HEAD = 34;
const ROW = 38;

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Message = { from: number; to: number; label: string; reply?: boolean };

/** Walks the messages one at a time, so the order is seen as well as read. */
function Packet({ x1, x2, y, index, of, clock }: { x1: number; x2: number; y: number; index: number; of: number; clock: SharedValue<number> }) {
  const animatedProps = useAnimatedProps(() => {
    const step = clock.value * of - index;
    const active = step >= 0 && step < 1;
    return { cx: x1 + (x2 - x1) * (active ? step : 0), opacity: active ? 1 : 0 };
  });
  return <AnimatedCircle cy={y} r={5} fill={colors.accent} animatedProps={animatedProps} />;
}

/** A UML sequence diagram: time runs downward, solid lines ask and dashed lines answer. */
export function SequenceDiagram({
  actors,
  messages,
  description,
  rows = messages.length,
}: {
  actors: string[];
  messages: Message[];
  description: string;
  /** Room for this many messages, so a diagram being built does not jump. */
  rows?: number;
}) {
  const lane = WIDTH / actors.length;
  const x = (actor: number) => lane * (actor + 0.5);
  const height = HEAD + rows * ROW + 12;
  const clock = useSharedValue(0);
  useEffect(() => {
    clock.value = 0;
    if (messages.length === 0) return;
    clock.value = withRepeat(withTiming(1, { duration: messages.length * 900, easing: Easing.linear }), -1);
  }, [clock, messages.length]);

  return (
    <View accessible accessibilityRole="image" accessibilityLabel={description} style={{ width: '100%', aspectRatio: WIDTH / height }}>
      <Svg width="100%" height="100%" viewBox={`0 0 ${WIDTH} ${height}`}>
        {actors.map((actor, i) => (
          <G key={actor}>
            <Line x1={x(i)} y1={HEAD} x2={x(i)} y2={height - 2} stroke={colors.paper} strokeDasharray="3 4" />
            <Rect x={x(i) - lane / 2 + 4} y={1} width={lane - 8} height={HEAD - 4} rx={10} fill={colors.surface} stroke={colors.accent} />
            <SvgText x={x(i)} y={20} fill={colors.ink} fontSize={11} fontFamily={fonts.semibold} textAnchor="middle">
              {actor}
            </SvgText>
          </G>
        ))}
        {messages.map((message, i) => {
          const x1 = x(message.from);
          const x2 = x(message.to);
          const y = HEAD + (i + 1) * ROW - 8;
          const back = x2 > x1 ? -7 : 7;
          const color = message.reply ? colors.muted : colors.ink;
          return (
            <G key={i}>
              <SvgText x={(x1 + x2) / 2} y={y - 7} fill={color} fontSize={10} fontFamily={fonts.mono} textAnchor="middle">
                {message.label}
              </SvgText>
              <Line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth={1.4} strokeDasharray={message.reply ? '5 4' : undefined} />
              <Path
                d={`M${x2 + back} ${y - 4}L${x2} ${y}L${x2 + back} ${y + 4}${message.reply ? '' : 'Z'}`}
                stroke={color}
                strokeWidth={1.4}
                fill={message.reply ? 'none' : color}
              />
              <Packet x1={x1} x2={x2} y={y} index={i} of={messages.length} clock={clock} />
            </G>
          );
        })}
      </Svg>
    </View>
  );
}
