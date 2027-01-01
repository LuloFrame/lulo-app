import { StyleSheet, Text, View } from 'react-native';

import { stats } from '@/engine/progress';
import { levelFor, levels } from '@/features/profile/levels';
import { useProgress } from '@/lib/progress';
import { colors, fonts, radius, spacing, text } from '@/ui/theme';

/** The app's name with streak and XP, on the home screen. */
export function TopBar() {
  const { streak, xp } = stats(useProgress(), new Date());

  return (
    <View style={styles.bar}>
      <Text style={text.heading}>Lulo</Text>
      <View style={styles.stats}>
        <Text style={[styles.chip, { color: colors.warn }]}>RACHA {streak}</Text>
        <Text style={styles.chip}>{xp.toLocaleString('es-CO')} XP</Text>
      </View>
    </View>
  );
}

export function ProfileHeader() {
  const { completed } = stats(useProgress(), new Date());
  const level = levelFor(completed);

  return (
    <View style={styles.user}>
      <View>
        <View style={styles.avatar}>
          <Text style={text.heading}>TÚ</Text>
        </View>
        <View style={styles.dot} />
      </View>
      <View style={styles.details}>
        <Text style={text.heading}>Tu perfil</Text>
        <Text style={text.body}>
          Nivel {level} · {levels[level - 1].name}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stats: { flexDirection: 'row', gap: spacing.sm },
  chip: {
    fontFamily: fonts.mono,
    fontSize: 12,
    color: colors.ink,
    backgroundColor: colors.surface,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    overflow: 'hidden',
  },
  user: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: colors.raised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 18,
    height: 18,
    borderRadius: radius.pill,
    borderWidth: 3,
    borderColor: colors.bg,
    backgroundColor: colors.good,
  },
  details: { flex: 1 },
});
