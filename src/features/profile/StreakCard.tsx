import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { sampleProfile } from '@/features/profile/sample';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { colors, radius, spacing, text } from '@/ui/theme';

const DAYS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

export function StreakCard({ onPressToday }: { onPressToday: () => void }) {
  const { streakDays, bestStreakDays, week } = sampleProfile;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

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
      <Button label={`Completa 1 lección hoy para asegurar el día ${streakDays + 1}`} onPress={onPressToday} />

      <Modal visible={open} transparent animationType="slide" onRequestClose={close}>
        <Pressable style={styles.backdrop} accessibilityLabel="Cerrar" onPress={close} />
        <SafeAreaView edges={['bottom']} style={styles.sheet}>
          <Text style={text.heading}>Registro de racha</Text>
          <Text style={text.body}>
            Racha actual: {streakDays} días. Mejor racha: {bestStreakDays} días.
          </Text>
          <Text style={text.body}>Cada día con al menos una lección completada mantiene tu racha.</Text>
          <Button label="Cerrar" variant="secondary" onPress={close} />
        </SafeAreaView>
      </Modal>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  week: { marginVertical: spacing.sm, alignItems: 'flex-start' },
  day: { alignItems: 'center', gap: spacing.sm },
  circle: { width: 32, height: 32, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  done: { backgroundColor: colors.good },
  pending: { borderWidth: 1, borderStyle: 'dashed', borderColor: colors.muted },
  check: { color: colors.onAccent, fontWeight: '700' },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: {
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
  },
});
