import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInLeft } from 'react-native-reanimated';

import { colors, radius, spacing, text } from '@/ui/theme';

type Bar = { label: string; value: number; text: string; bad?: boolean };

/** Horizontal bars to scale against the largest one, each growing in after the previous. */
export function Bars({ bars, description }: { bars: Bar[]; description: string }) {
  const max = Math.max(...bars.map((bar) => bar.value));
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={description} style={styles.list}>
      {bars.map((bar, i) => (
        <View key={bar.label} style={styles.item}>
          <View style={styles.heading}>
            <Text style={text.label}>{bar.label}</Text>
            <Text style={[text.heading, bar.bad && { color: colors.bad }]}>{bar.text}</Text>
          </View>
          <View style={styles.track}>
            <Animated.View
              entering={FadeInLeft.delay(150 + i * 250).duration(500)}
              style={[styles.fill, { width: `${(bar.value / max) * 100}%`, backgroundColor: bar.bad ? colors.bad : colors.accent }]}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { width: '100%', gap: spacing.lg, padding: spacing.sm },
  item: { gap: spacing.sm },
  heading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm },
  track: { height: 14, borderRadius: radius.pill, backgroundColor: colors.raised, overflow: 'hidden' },
  // A tiny share still shows as a dot.
  fill: { height: '100%', minWidth: 6, borderRadius: radius.pill },
});
