import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { topics } from '@/content';
import { colors, radius, spacing, text } from '@/ui/theme';

export function TopicList() {
  return (
    <View style={styles.list}>
      {topics.map((topic) => (
        <Link key={topic.id} href={`/topic/${topic.id}`} style={styles.item}>
          <Text style={text.heading}>{topic.title}</Text>
          {'\n'}
          <Text style={text.label}>{topic.sections.length > 0 ? `${topic.sections.length} SECCIONES` : 'PRONTO'}</Text>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.sm },
  item: { lineHeight: 30, padding: spacing.lg, borderRadius: radius.card, backgroundColor: colors.surface, overflow: 'hidden' },
});
