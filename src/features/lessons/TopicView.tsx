import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { sections, topics } from '@/content';
import { colors, radius, spacing, text } from '@/ui/theme';

export function TopicView({ id }: { id: string }) {
  const topic = topics.find((item) => item.id === id);
  if (!topic) return <Text style={[text.body, styles.screen]}>Tema no encontrado</Text>;

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={text.title}>{topic.title}</Text>
      <Text style={text.body}>{topic.summary}</Text>
      {topic.sections.length === 0 && <Text style={text.label}>PRONTO</Text>}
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
            style={({ pressed }) => [styles.item, !ready && styles.locked, pressed && styles.pressed]}
          >
            <View style={[styles.number, ready && styles.numberReady]}>
              <Text style={[text.label, ready && { color: colors.onAccent }]}>{i + 1}</Text>
            </View>
            <View style={styles.details}>
              <Text style={text.heading}>{section.title}</Text>
              <Text style={text.body}>{section.summary}</Text>
              {!ready && <Text style={text.label}>PRONTO</Text>}
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { width: '100%', maxWidth: 430, alignSelf: 'center', padding: spacing.md, gap: spacing.md },
  item: { flexDirection: 'row', gap: spacing.md, padding: spacing.lg, borderRadius: radius.card, backgroundColor: colors.surface },
  locked: { opacity: 0.55 },
  pressed: { transform: [{ scale: 0.98 }] },
  number: { width: 32, height: 32, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.raised },
  numberReady: { backgroundColor: colors.accent },
  details: { flex: 1, gap: 4 },
});
