import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { lessons } from '@/content';
import { colors, radius, spacing, text } from '@/ui/theme';

export function LessonList() {
  return (
    <ScrollView contentContainerStyle={styles.list}>
      {lessons.map((lesson) => (
        <Link key={lesson.id} href={`/lesson/${lesson.id}`} style={styles.item}>
          <Text>{lesson.title}</Text>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.md, gap: spacing.sm },
  item: { ...text.heading, padding: spacing.lg, borderRadius: radius.card, backgroundColor: colors.surface, overflow: 'hidden' },
});
