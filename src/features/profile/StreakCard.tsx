import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ActivityGrid } from '@/features/profile/ActivityGrid';
import { sampleProfile } from '@/features/profile/sample';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Sheet } from '@/ui/Sheet';
import { colors, radius, spacing, text } from '@/ui/theme';

const DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

export function StreakCard({ onPressToday }: { onPressToday: () => void }) {
  const { streakDays, bestStreakDays, week } = sampleProfile;
  const [open, setOpen] = useState(false);

  return (
    <Card>
      <Pressable accessibilityRole="button" accessibilityHint="Abre el registro de racha" onPress={() => setOpen(true)}>
        <View style={styles.row}>
          <Text style={text.label}>RACHA ACTIVA</Text>
          <Text style={text.label}>MEJOR MARCA</Text>
        </View>
        <View style={styles.row}>
          <Text style={text.body}>
            <Text style={text.title}>{streakDays}</Text> días seguidos
          </Text>
          <Text style={text.heading}>{bestStreakDays} días</Text>
        </View>
      </Pressable>
      <View style={[styles.row, styles.week]}>
        {DAYS.map((day, i) => (
          <View key={day} style={styles.day} accessible accessibilityLabel={`${day}: ${week[i] ? 'cumplido' : 'pendiente'}`}>
            <View style={[styles.circle, week[i] ? styles.done : styles.pending]}>
              <Text style={styles.check}>{week[i] ? '✓' : ''}</Text>
            </View>
            <Text style={text.label}>{day}</Text>
          </View>
        ))}
      </View>
      <Pressable accessibilityRole="button" onPress={() => setOpen(true)} hitSlop={12}>
        <Text style={styles.link}>Ver historial</Text>
      </Pressable>
      <Button label={`Completa 1 lección hoy para asegurar el día ${streakDays + 1}`} onPress={onPressToday} />

      <Sheet title="Registro de racha" visible={open} onClose={() => setOpen(false)}>
        <Text style={text.body}>
          Racha actual: {streakDays} días. Mejor racha: {bestStreakDays} días.
        </Text>
        <Text style={text.body}>Cada día con al menos una lección completada mantiene tu racha.</Text>
        <ActivityGrid />
      </Sheet>
    </Card>
  );
}

const styles = StyleSheet.create({
  link: { ...text.body, color: colors.accent, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  week: { marginVertical: spacing.sm, alignItems: 'flex-start' },
  day: { alignItems: 'center', gap: spacing.sm },
  circle: { width: 32, height: 32, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  done: { backgroundColor: colors.good },
  pending: { borderWidth: 1, borderStyle: 'dashed', borderColor: colors.muted },
  check: { color: colors.onAccent, fontWeight: '700' },
});
