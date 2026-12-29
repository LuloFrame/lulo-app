import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Question } from '@/content/types';
import { colors, spacing, text } from '@/ui/theme';

type Props = { question: Question; chosen: number | null; onChoose: (index: number) => void };

export function QuestionCard({ question, chosen, onChoose }: Props) {
  const answered = chosen !== null;
  return (
    <View style={styles.card}>
      <Text style={text.heading}>{question.prompt}</Text>
      {question.options.map((option, i) => {
        const mark = !answered ? null : i === question.answer ? colors.good : i === chosen ? colors.bad : null;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: i === chosen, disabled: answered }}
            disabled={answered}
            onPress={() => onChoose(i)}
            style={[styles.option, mark && { borderColor: mark }]}
          >
            <Text style={[text.body, { color: mark ?? colors.ink }]}>{option}</Text>
          </Pressable>
        );
      })}
      {answered && (
        <Text accessibilityLiveRegion="polite" style={text.body}>
          {chosen === question.answer ? 'Correcto. ' : 'No exactamente. '}
          {question.why}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.md },
  option: { padding: spacing.md, borderRadius: 18, borderWidth: 1, borderColor: colors.raised, backgroundColor: colors.surface },
});
