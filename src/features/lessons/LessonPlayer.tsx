import { type ReactNode, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown, SlideInRight } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import type { SectionBody, Simulator } from '@/content/types';
import { ConfigDemo } from '@/features/lessons/ConfigDemo';
import { Drawing } from '@/features/lessons/Drawing';
import { Glyph } from '@/features/lessons/Glyph';
import { Headline } from '@/features/lessons/Headline';
import { OrderCard } from '@/features/lessons/OrderCard';
import { QuestionCard } from '@/features/lessons/QuestionCard';
import { toSteps } from '@/features/lessons/steps';
import { Button } from '@/ui/Button';
import { ProgressBar } from '@/ui/ProgressBar';
import { colors, radius, spacing, text } from '@/ui/theme';
import { useWide, WIDE_WIDTH } from '@/ui/useWide';

type Props = {
  lesson: SectionBody;
  renderSimulator: (scenario: Simulator) => ReactNode;
  onDone: () => void;
  /** Called once, on reaching the last screen. */
  onComplete: (correct: number, total: number) => void;
  /** Called for each question answered, to plan its review. */
  onAnswer: (prompt: string, correct: boolean) => void;
};

export function LessonPlayer({ lesson, renderSimulator, onDone, onComplete, onAnswer }: Props) {
  const wide = useWide();
  const steps = toSteps(lesson);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const step = steps[index];
  const last = index === steps.length - 1;
  // The lesson ends at the completion screen; the deep dive does not count until opened.
  const end = steps.findIndex((item) => item.kind === 'done') + 1;
  const length = index < end ? end : steps.length;
  const done = step.kind === 'done';
  const waiting = (step.kind === 'question' || step.kind === 'order') && answers[index] === undefined;
  // An ordering exercise is stored as 1 when solved without a wrong tap.
  const right = steps.filter(
    (item, i) => (item.kind === 'question' && answers[i] === item.question.answer) || (item.kind === 'order' && answers[i] === 1),
  ).length;
  const total = steps.filter((item) => item.kind === 'question' || item.kind === 'order').length;
  // On a computer a screen with something to look at uses two columns; the rest stay at reading width.
  const two = (step.kind === 'text' && step.config !== undefined) || step.kind === 'simulator' || step.kind === 'order' || ((step.kind === 'text' || step.kind === 'question') && step.drawing !== undefined);
  // Screens in a row that draw the system share one page, so the diagram stays and transforms.
  const drawn = (i: number) => {
    const item = steps[i];
    return item?.kind === 'text' && item.drawing !== undefined;
  };
  let first = index;
  while (drawn(first) && drawn(first - 1)) first--;
  const label = (
    <Animated.Text key={`label-${index}`} entering={FadeIn.duration(400)} style={[text.label, styles.label]}>
      {step.label}
    </Animated.Text>
  );

  const forward = () => {
    if (steps[index + 1]?.kind === 'done') onComplete(right, total);
    setIndex(index + 1);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={[styles.column, wide && styles.wideColumn, styles.header]}>
        <Pressable accessibilityRole="button" accessibilityLabel="Salir de la lección" onPress={onDone} hitSlop={12}>
          <Text style={styles.close}>✕</Text>
        </Pressable>
        <View style={styles.progress}>
          <ProgressBar value={(index + 1) / length} />
        </View>
        <Text style={text.label}>
          {index + 1}/{length}
        </Text>
      </View>

      {/* On a phone it sits outside the scroll, so it never slides under the progress bar. */}
      {!wide && <View style={styles.column}>{label}</View>}

      {/* The key replays the entrance and resets scroll and simulator on each step. */}
      <Animated.View key={first} entering={SlideInRight.springify().damping(22).stiffness(220)} style={styles.page}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.column, wide && (two ? styles.wideColumn : styles.reading), styles.content, wide && styles.centered]}
        >
          {/* Beside a drawing the label stays with its title instead of at the top of the columns. */}
          {wide && !(step.kind === 'text' && step.drawing) && label}
          {step.kind === 'text' && (
            // On a phone the picture takes the free room and the words sit above the buttons.
            <View style={[styles.textStep, wide ? step.drawing && styles.split : styles.grow]}>
              {step.drawing && (
                <View style={wide ? styles.widePanelBox : styles.hero}>
                  <Animated.View entering={FadeInDown.duration(500)} style={[styles.panel, wide && styles.widePanel]}>
                    <Drawing spec={step.drawing} description={step.body.replaceAll('*', '')} />
                  </Animated.View>
                </View>
              )}
              {!wide && step.glyph && (
                <View key={`glyph-${index}`} style={styles.hero}>
                  <Glyph name={step.glyph} />
                </View>
              )}
              {/* A fixed floor under a drawing, so it does not shift between screens. */}
              <View key={index} style={[styles.words, wide ? step.drawing && styles.half : step.drawing && styles.caption]}>
                {wide && step.drawing && label}
                {wide && step.glyph && (
                  <View style={styles.start}>
                    <Glyph name={step.glyph} />
                  </View>
                )}
                <Headline body={step.body} />
              </View>
              {step.config && <ConfigDemo variants={step.config} />}
            </View>
          )}
          {step.kind === 'question' && (
            // Like the text steps: the drawing sits beside the question on a computer.
            <View style={[styles.textStep, wide ? step.drawing && styles.split : styles.grow]}>
              {step.drawing && (
                <View style={[styles.panel, styles.questionPanel, wide && styles.widePanel, wide && styles.half]}>
                  <Drawing spec={step.drawing} description={step.question.prompt} />
                </View>
              )}
              <View style={wide ? step.drawing && styles.half : styles.grow}>
                <QuestionCard
                  question={step.question}
                  chosen={answers[index] ?? null}
                  onChoose={(choice) => {
                    onAnswer(step.question.prompt, choice === step.question.answer);
                    setAnswers({ ...answers, [index]: choice });
                  }}
                />
              </View>
            </View>
          )}
          {step.kind === 'order' && (
            <OrderCard
              exercise={step.exercise}
              solved={answers[index] !== undefined}
              onSolve={(clean) => setAnswers({ ...answers, [index]: clean ? 1 : 0 })}
            />
          )}
          {step.kind === 'simulator' && renderSimulator(step.scenario)}
          {step.kind === 'done' && (
            <>
              <View style={!wide && styles.hero}>
                <Glyph name="done" />
              </View>
              <Headline body={`Buen trabajo. Acertaste ${right} de ${total} preguntas.`} />
            </>
          )}
        </ScrollView>
      </Animated.View>

      {!waiting && (
        <Animated.View entering={FadeInDown.duration(300)} style={[styles.column, wide && styles.wideColumn, styles.footer]}>
          {index > 0 && !done && !last && <Button label="Atrás" variant="secondary" onPress={() => setIndex(index - 1)} />}
          {done && !last && <Button label="A fondo" variant="secondary" onPress={forward} />}
          <View style={wide ? styles.nextWide : styles.next}>
            <Button label={done || last ? 'Terminar' : 'Continuar'} onPress={done || last ? onDone : forward} />
          </View>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, overflow: 'hidden' },
  column: { width: '100%', maxWidth: 430, alignSelf: 'center', paddingHorizontal: spacing.lg },
  wideColumn: { maxWidth: WIDE_WIDTH },
  reading: { maxWidth: 640 },
  textStep: { gap: spacing.lg },
  split: { flexDirection: 'row-reverse', alignItems: 'center', gap: 48 },
  words: { gap: spacing.md },
  half: { flex: 1 },
  grow: { flexGrow: 1 },
  hero: { flexGrow: 1, justifyContent: 'center' },
  caption: { minHeight: 170 },
  start: { alignSelf: 'flex-start' },
  widePanelBox: { flex: 1, maxWidth: 480 },
  questionPanel: { maxWidth: 300 },
  widePanel: { maxWidth: '100%', padding: spacing.lg },
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingTop: spacing.md },
  close: { color: colors.muted, fontSize: 18 },
  progress: { flex: 1 },
  nextWide: { width: 240, marginLeft: 'auto' },
  // minHeight 0 lets the page shrink, so only its content scrolls and the footer stays put (web).
  page: { flex: 1, minHeight: 0 },
  scroll: { flex: 1 },
  content: { flexGrow: 1, paddingVertical: spacing.md, gap: spacing.md },
  centered: { justifyContent: 'center' },
  label: { color: colors.accent, paddingTop: spacing.md },
  panel: { width: '100%', maxWidth: 380, alignSelf: 'center', padding: spacing.sm, borderRadius: radius.card, borderWidth: 1, borderColor: colors.raised, backgroundColor: '#1e2030' },
  footer: { flexDirection: 'row', gap: spacing.sm, paddingBottom: spacing.md },
  next: { flex: 1 },
});
