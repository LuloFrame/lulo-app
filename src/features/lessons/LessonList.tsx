import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { lessons } from '@/content';
import { colors, spacing } from '@/ui/theme';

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
  item: { padding: spacing.md, borderRadius: 12, backgroundColor: colors.surface, color: colors.ink },
});
