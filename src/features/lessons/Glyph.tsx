import Animated, { ZoomIn } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { colors } from '@/ui/theme';

export type GlyphName = 'idea' | 'cost' | 'next' | 'deep' | 'interview' | 'done';

const SHAPES: Record<GlyphName, { color: string; path: string }> = {
  idea: { color: colors.warn, path: 'M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10.5c-.8.8-1 1.5-1 2.5H9c0-1-.2-1.7-1-2.5A6 6 0 0 1 12 3z' },
  cost: { color: colors.warn, path: 'M12 4v16M6 20h12M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z' },
  next: { color: colors.accent, path: 'M4 12h15M13 6l6 6-6 6' },
  deep: { color: colors.mastery, path: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5' },
  interview: { color: colors.mastery, path: 'M4 5h16v11H10l-5 4v-4H4zM9 10h.01M12 10h.01M15 10h.01' },
  done: { color: colors.good, path: 'M6 12.5l4 4 8-9' },
};

/** The illustration of a screen without a diagram: an icon inside two soft rings. */
export function Glyph({ name }: { name: GlyphName }) {
  const { color, path } = SHAPES[name];
  return (
    <Animated.View entering={ZoomIn.duration(450)} style={{ alignSelf: 'flex-start' }}>
      <Svg width={96} height={96} viewBox="0 0 148 148">
        <Circle cx={74} cy={74} r={72} fill={color} opacity={0.07} />
        <Circle cx={74} cy={74} r={50} fill={color} opacity={0.14} />
        <Path d={path} transform="translate(44 44) scale(2.5)" fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </Animated.View>
  );
}
