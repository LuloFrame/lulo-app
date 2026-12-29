import { StyleSheet, Text, View } from 'react-native';

import { lessons } from '@/content';
import { colors, spacing } from '@/ui/theme';

export function LessonView({ id }: { id: string }) {
  const lesson = lessons.find((item) => item.id === id);
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{lesson?.title ?? 'Lección no encontrada'}</Text>
      {lesson && <Text style={styles.body}>{lesson.summary}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: spacing.md, gap: spacing.sm },
  title: { color: colors.ink, fontSize: 24, fontWeight: '700' },
  body: { color: colors.muted, fontSize: 16 },
});
