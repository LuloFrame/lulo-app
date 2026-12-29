import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';

import { colors, radius } from '@/ui/theme';

/** `value` goes from 0 to 1. */
export function ProgressBar({ value, color = colors.accent }: { value: number; color?: string }) {
  const percent = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  const fill = useAnimatedStyle(() => ({ width: withSpring(`${percent}%`, { dampingRatio: 1, duration: 500 }) }));
  return (
    <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: percent }} style={styles.track}>
      <Animated.View style={[styles.fill, { backgroundColor: color }, fill]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 6, borderRadius: radius.pill, backgroundColor: colors.raised, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
});
