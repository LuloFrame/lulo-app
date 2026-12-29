import { StyleSheet, Text, View } from 'react-native';

import { sampleProfile } from '@/features/profile/sample';
import { colors, fonts, radius, spacing, text } from '@/ui/theme';

export function ProfileHeader() {
  const { name, handle, role, level, streakDays, xp } = sampleProfile;
  const initials = name.split(' ').map((word) => word[0]).join('');

  return (
    <View style={styles.header}>
      <View style={styles.bar}>
        <Text style={text.heading}>Lulo</Text>
        <View style={styles.stats}>
          <Text style={[styles.chip, { color: colors.warn }]}>RACHA {streakDays}</Text>
          <Text style={styles.chip}>{xp.toLocaleString('es-CO')} XP</Text>
        </View>
      </View>
      <View style={styles.user}>
        <View>
          <View style={styles.avatar}>
            <Text style={text.heading}>{initials}</Text>
          </View>
          <View style={styles.dot} />
        </View>
        <View style={styles.details}>
          <Text style={text.heading}>{name}</Text>
          <Text style={text.label}>{handle}</Text>
          <Text style={text.body}>
            {role} · Nivel {level}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: spacing.lg },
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
