import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { lessons } from '@/content';
import { colors, radius, spacing, text } from '@/ui/theme';

export function LessonList() {
  return (
    <View style={styles.list}>
      {lessons.map((lesson) => (
        <Link key={lesson.id} href={`/lesson/${lesson.id}`} style={styles.item}>
          <Text>{lesson.title}</Text>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  item: { ...text.heading, padding: spacing.lg, borderRadius: radius.card, backgroundColor: colors.surface, overflow: 'hidden' },
});
