import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/ui/theme';

/** `value` goes from 0 to 1. */
export function ProgressBar({ value, color = colors.accent }: { value: number; color?: string }) {
  const percent = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  return (
    <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: percent }} style={styles.track}>
      <View style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 6, borderRadius: radius.pill, backgroundColor: colors.raised, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
});
