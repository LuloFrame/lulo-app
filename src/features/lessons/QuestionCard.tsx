import { notificationAsync, NotificationFeedbackType } from 'expo-haptics';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import type { Question } from '@/content/types';
import { colors, spacing, text } from '@/ui/theme';
import { useWide } from '@/ui/useWide';

type Props = { question: Question; chosen: number | null; onChoose: (index: number) => void };

export function QuestionCard({ question, chosen, onChoose }: Props) {
  const answered = chosen !== null;
  const wide = useWide();
  return (
    <View style={[styles.card, !wide && styles.grow]}>
      {/* On a phone the answers sit low, near the thumb. */}
      <View style={!wide && styles.hero}>
        <Text style={styles.prompt}>{question.prompt}</Text>
      </View>
      {question.options.map((option, i) => {
        const mark = !answered ? null : i === question.answer ? colors.good : i === chosen ? colors.bad : null;
        return (
          <Animated.View key={option} entering={FadeInDown.delay(150 + i * 90).duration(400)}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: i === chosen, disabled: answered }}
            disabled={answered}
            onPress={() => {
              notificationAsync(i === question.answer ? NotificationFeedbackType.Success : NotificationFeedbackType.Error);
              onChoose(i);
            }}
            style={({ pressed }) => [styles.option, mark && { borderColor: mark }, pressed && styles.pressed]}
          >
            <Text style={[text.body, { color: mark ?? colors.ink }]}>{option}</Text>
          </Pressable>
          </Animated.View>
        );
      })}
      {answered && (
        <Animated.View
          entering={FadeInDown.springify().damping(18)}
          accessibilityLiveRegion="polite"
          style={[styles.feedback, { borderLeftColor: chosen === question.answer ? colors.good : colors.warn }]}
        >
          <Text style={[text.heading, { color: chosen === question.answer ? colors.good : colors.warn }]}>
            {chosen === question.answer ? 'Correcto' : 'No exactamente'}
          </Text>
          <Text style={text.body}>{question.why}</Text>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md, width: '100%', maxWidth: 600, alignSelf: 'center' },
  prompt: { ...text.heading, fontSize: 22, lineHeight: 29 },
  grow: { flexGrow: 1 },
  hero: { flexGrow: 1, justifyContent: 'center' },
  pressed: { transform: [{ scale: 0.98 }] },
  feedback: { padding: spacing.md, gap: spacing.sm, borderRadius: 14, borderLeftWidth: 3, backgroundColor: colors.surface },
  option: { padding: spacing.md, borderRadius: 18, borderWidth: 1, borderColor: colors.raised, backgroundColor: colors.surface },
});
