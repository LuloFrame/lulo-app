import { impactAsync, ImpactFeedbackStyle, notificationAsync, NotificationFeedbackType } from 'expo-haptics';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeOut, LinearTransition } from 'react-native-reanimated';

import type { OrderExercise } from '@/content/types';
import { mix } from '@/engine/order';
import { SequenceDiagram } from '@/ui/SequenceDiagram';
import { colors, radius, spacing, text } from '@/ui/theme';
import { useWide } from '@/ui/useWide';

type Props = {
  exercise: OrderExercise;
  /** Already solved, when coming back to the screen. */
  solved: boolean;
  /** `clean` is true when no wrong step was tapped. */
  onSolve: (clean: boolean) => void;
};

/** Tap the steps in order; each right one is drawn in the sequence diagram. */
export function OrderCard({ exercise: { prompt, actors, steps, why }, solved, onSolve }: Props) {
  const wide = useWide();
  const [placed, setPlaced] = useState(solved ? steps.length : 0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [clean, setClean] = useState(true);
  const done = placed === steps.length;

  const tap = (index: number) => {
    if (index !== placed) {
      notificationAsync(NotificationFeedbackType.Error);
      setWrong(index);
      setClean(false);
      return;
    }
    setWrong(null);
    setPlaced(placed + 1);
    if (placed + 1 === steps.length) {
      notificationAsync(NotificationFeedbackType.Success);
      onSolve(clean);
    } else impactAsync(ImpactFeedbackStyle.Light);
  };

  return (
    <View style={[styles.card, wide ? styles.wide : styles.grow]}>
      <View style={wide ? styles.half : styles.hero}>
        <View style={styles.stage}>
          <SequenceDiagram actors={actors} messages={steps.slice(0, placed)} rows={steps.length} description={prompt} />
        </View>
      </View>
      <View style={[styles.choices, wide && styles.half]}>
        {/* The hint takes the prompt's place, so no step moves or falls off the screen. */}
        <Text accessibilityLiveRegion="polite" style={[styles.prompt, wrong !== null && { color: colors.warn }]}>
          {wrong === null ? prompt : 'Ese paso va más adelante.'}
        </Text>
        {mix(steps.length)
          .filter((index) => index >= placed)
          .map((index) => (
            <Animated.View key={index} layout={LinearTransition.duration(250)} exiting={FadeOut.duration(150)}>
              <Pressable
                accessibilityRole="button"
                onPress={() => tap(index)}
                style={({ pressed }) => [styles.step, wrong === index && styles.wrong, pressed && styles.pressed]}
              >
                <Text style={[text.body, { color: wrong === index ? colors.warn : colors.ink }]}>{steps[index].text}</Text>
              </Pressable>
            </Animated.View>
          ))}
        {done && (
          <Animated.View entering={FadeInDown.springify().damping(18)} accessibilityLiveRegion="polite" style={styles.feedback}>
            <Text style={[text.heading, { color: colors.good }]}>Secuencia completa</Text>
            <Text style={text.body}>{why}</Text>
          </Animated.View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md, width: '100%' },
  wide: { flexDirection: 'row', alignItems: 'center', gap: 48 },
  half: { flex: 1 },
  grow: { flexGrow: 1 },
  hero: { flexGrow: 1, justifyContent: 'center' },
  stage: { borderRadius: radius.card, borderWidth: 1, borderColor: colors.raised, padding: spacing.sm, backgroundColor: '#1e2030' },
  choices: { gap: 6 },
  prompt: { ...text.heading, fontSize: 20, lineHeight: 26, minHeight: 52 },
  step: { paddingVertical: 8, paddingHorizontal: spacing.md, borderRadius: 16, borderWidth: 1, borderColor: colors.raised, backgroundColor: colors.surface },
  wrong: { borderColor: colors.warn },
  pressed: { transform: [{ scale: 0.98 }] },
  feedback: { padding: spacing.md, gap: spacing.sm, borderRadius: 14, borderLeftWidth: 3, borderLeftColor: colors.good, backgroundColor: colors.surface },
});
