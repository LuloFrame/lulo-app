import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { getReminder, remindersSupported, setReminder } from '@/lib/reminder';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { colors, spacing, text } from '@/ui/theme';

const HOURS = [8, 12, 19, 21];

export function ReminderCard() {
  const [hour, setHour] = useState<number | null>(null);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    getReminder().then(setHour);
  }, []);

  const choose = async (next: number | null) => {
    const ok = await setReminder(next);
    setDenied(!ok);
    setHour(ok ? next : null);
  };

  return (
    <Card>
      <View style={styles.content}>
        <Text style={text.label}>RECORDATORIO DIARIO</Text>
        {remindersSupported ? (
          <>
            <Text style={text.body}>{hour === null ? 'Apagado. Elige una hora.' : `Te avisamos cada día a las ${hour}:00.`}</Text>
            <View style={styles.row}>
              {HOURS.map((option) => (
                <View key={option} style={styles.option}>
                  <Button variant={option === hour ? 'primary' : 'secondary'} label={`${option}:00`} onPress={() => choose(option)} />
                </View>
              ))}
            </View>
            {hour !== null && <Button variant="secondary" label="Apagar" onPress={() => choose(null)} />}
            {denied && <Text style={[text.body, { color: colors.warn }]}>Activa las notificaciones de Lulo en los ajustes del celular.</Text>}
          </>
        ) : (
          <Text style={text.body}>Disponible en la app del celular.</Text>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.sm },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  option: { flexGrow: 1 },
});
