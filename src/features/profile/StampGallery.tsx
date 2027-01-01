import { StyleSheet, Text, View } from 'react-native';

import { stats } from '@/engine/progress';
import { levels } from '@/features/profile/levels';
import { Stamp } from '@/features/profile/Stamp';
import { useProgress } from '@/lib/progress';
import { colors, radius, spacing, text } from '@/ui/theme';

/** Every stamp, with the ones still locked faded. */
export function StampGallery() {
  const { completed } = stats(useProgress(), new Date());

  return (
    <View style={styles.grid}>
      {levels.map((level) => {
        const unlocked = completed >= level.sections;
        return (
          <View key={level.name} style={styles.item}>
            <View style={!unlocked && styles.locked}>
              <Stamp level={level} edge={colors.surface} />
            </View>
            <Text style={text.heading}>{level.name}</Text>
            <Text style={text.label}>{unlocked ? 'TUYO' : `${level.sections} SECCIONES`}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  item: { width: '48%', flexGrow: 1, alignItems: 'center', gap: spacing.sm, padding: spacing.md, borderRadius: radius.card, backgroundColor: colors.surface },
  locked: { opacity: 0.35 },
});
