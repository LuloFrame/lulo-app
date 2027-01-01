import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { sections, topics } from '@/content';
import { mastery } from '@/engine/review';
import { questionsOf } from '@/features/lessons/questions';
import { useProgress } from '@/lib/progress';
import { ProgressBar } from '@/ui/ProgressBar';
import { colors, radius, spacing, text } from '@/ui/theme';
import { useWide } from '@/ui/useWide';

export function TopicView({ id }: { id: string }) {
  const wide = useWide();
  const progress = useProgress();
  const done = progress.sections;
  const topic = topics.find((item) => item.id === id);
  if (!topic) return <Text style={[text.body, styles.screen]}>Tema no encontrado</Text>;
  const finished = topic.sections.filter((sectionId) => done[sectionId]).length;
  const next = topic.sections.find((sectionId) => !done[sectionId]);
  const own = sections.filter((section) => topic.sections.includes(section.id));
  const remembered = mastery(questionsOf(own).map((item) => item.question.prompt), progress);

  return (
    <ScrollView contentContainerStyle={[styles.screen, wide && styles.wide]}>
      <Text style={text.title}>{topic.title}</Text>
      <Text style={text.body}>{topic.summary}</Text>
      {topic.sections.length === 0 ? (
        <Text style={text.label}>PRONTO</Text>
      ) : (
        <View style={styles.progress}>
          <Text style={text.label}>
            {finished} DE {topic.sections.length} SECCIONES
          </Text>
          <ProgressBar value={finished / topic.sections.length} color={colors.good} />
          <Text style={[text.label, { color: colors.mastery }]}>DOMINIO {Math.round(remembered * 100)}%</Text>
          <ProgressBar value={remembered} color={colors.mastery} />
          <Text style={text.body}>Sube cuando aciertas de nuevo otro día.</Text>
        </View>
      )}
      <View style={styles.sections}>
      {topic.sections.map((sectionId, i) => {
        const section = sections.find((item) => item.id === sectionId);
        if (!section) return null;
        const ready = section.status === 'ready';
        return (
          <Pressable
            key={section.id}
            accessibilityRole="button"
            accessibilityState={{ disabled: !ready }}
            disabled={!ready}
            onPress={() => router.push(`/lesson/${section.id}`)}
            style={({ pressed }) => [styles.item, section.id === next && styles.next, !ready && styles.locked, pressed && styles.pressed]}
          >
            <View style={[styles.number, ready && styles.numberReady, done[section.id] && styles.numberDone]}>
              <Text style={[text.label, ready && { color: colors.onAccent }]}>{done[section.id] ? '✓' : i + 1}</Text>
            </View>
            <View style={styles.details}>
              <Text style={text.heading}>{section.title}</Text>
              <Text style={text.body}>{section.summary}</Text>
              {!ready && <Text style={text.label}>PRONTO</Text>}
            </View>
          </Pressable>
        );
      })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { width: '100%', maxWidth: 430, alignSelf: 'center', padding: spacing.md, gap: spacing.md },
  wide: { maxWidth: 640, paddingTop: spacing.lg },
  progress: { gap: spacing.sm },
  sections: { gap: spacing.sm },
  item: { flexDirection: 'row', gap: spacing.md, padding: spacing.md, borderRadius: radius.card, borderWidth: 1, borderColor: colors.surface, backgroundColor: colors.surface },
  next: { borderColor: colors.accent },
  locked: { opacity: 0.55 },
  pressed: { transform: [{ scale: 0.98 }] },
  number: { width: 32, height: 32, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.raised },
  numberReady: { backgroundColor: colors.accent },
  numberDone: { backgroundColor: colors.good },
  details: { flex: 1, gap: 4 },
});
