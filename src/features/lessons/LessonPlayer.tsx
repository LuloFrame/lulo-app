import { type ReactNode, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { LessonBody, Simulator } from '@/content/types';
import { cluster } from '@/engine/diagram';
import { QuestionCard } from '@/features/lessons/QuestionCard';
import { toSteps } from '@/features/lessons/steps';
import { Button } from '@/ui/Button';
import { Diagram } from '@/ui/Diagram';
import { ProgressBar } from '@/ui/ProgressBar';
import { spacing, text } from '@/ui/theme';

type Props = {
  lesson: LessonBody;
  renderSimulator: (scenario: Simulator) => ReactNode;
  onDone: () => void;
};

export function LessonPlayer({ lesson, renderSimulator, onDone }: Props) {
  const steps = toSteps(lesson);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const step = steps[index];
  const last = index === steps.length - 1;
  const waiting = step.kind === 'question' && answers[index] === undefined;

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <View style={styles.column}>
        <ProgressBar value={(index + 1) / steps.length} />
      </View>
      {/* The key resets the scroll position and the simulator on each step. */}
      <ScrollView key={index} contentContainerStyle={[styles.column, styles.content]}>
        <Text style={text.label}>{step.label}</Text>
        {step.kind === 'text' && (
          <>
            <Text style={text.heading}>{step.body}</Text>
            {step.drawing && <Diagram diagram={cluster(step.drawing)} description={step.body} />}
          </>
        )}
        {step.kind === 'question' && (
          <QuestionCard
            question={step.question}
            chosen={answers[index] ?? null}
            onChoose={(choice) => setAnswers({ ...answers, [index]: choice })}
          />
        )}
        {step.kind === 'simulator' && renderSimulator(step.scenario)}
      </ScrollView>
      {!waiting && (
        <View style={[styles.column, styles.footer]}>
          {index > 0 && <Button label="Atrás" variant="secondary" onPress={() => setIndex(index - 1)} />}
          <View style={styles.next}>
            <Button label={last ? 'Terminar' : 'Continuar'} onPress={last ? onDone : () => setIndex(index + 1)} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingTop: spacing.sm },
  column: { width: '100%', maxWidth: 430, alignSelf: 'center', paddingHorizontal: spacing.md },
  content: { paddingVertical: spacing.lg, gap: spacing.md },
  footer: { flexDirection: 'row', gap: spacing.sm, paddingBottom: spacing.md },
  next: { flex: 1 },
});
