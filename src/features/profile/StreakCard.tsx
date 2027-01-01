import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ActivityGrid } from '@/features/profile/ActivityGrid';
import { GRACE_DAYS, stats } from '@/engine/progress';
import { useProgress } from '@/lib/progress';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { Sheet } from '@/ui/Sheet';
import { colors, radius, spacing, text } from '@/ui/theme';

const DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

export function StreakCard({ onPressToday }: { onPressToday: () => void }) {
  const { streak, best, week, activeToday, graceLeft } = stats(useProgress(), new Date());
  const action = activeToday
    ? 'Hoy ya cuenta. Haz otra si quieres'
    : `Asegura hoy el día ${streak + 1}`;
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
            <Text style={text.title}>{streak}</Text> {streak === 1 ? 'día seguido' : 'días seguidos'}
          </Text>
          <Text style={text.heading}>{best} {best === 1 ? 'día' : 'días'}</Text>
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
      <Button label={action} onPress={onPressToday} />

      <Sheet title="Registro de racha" visible={open} onClose={() => setOpen(false)}>
        <Text style={text.body}>
          Racha actual en días: {streak}. Mejor racha: {best}.
        </Text>
        <Text style={text.body}>Cada día con una lección o el reto diario suma a tu racha.</Text>
        <Text style={text.body}>
          Puedes faltar {GRACE_DAYS} días por semana sin perderla. Te {graceLeft === 1 ? 'queda' : 'quedan'} {graceLeft}.
        </Text>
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
