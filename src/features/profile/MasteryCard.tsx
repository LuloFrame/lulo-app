import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { stats } from '@/engine/progress';
import { levelFor, levels } from '@/features/profile/levels';
import { Stamp } from '@/features/profile/Stamp';
import { useProgress } from '@/lib/progress';
import { Card } from '@/ui/Card';
import { ProgressBar } from '@/ui/ProgressBar';
import { Sheet } from '@/ui/Sheet';
import { colors, radius, spacing, text } from '@/ui/theme';

export function MasteryCard() {
  const { completed } = stats(useProgress(), new Date());
  const level = levelFor(completed);
  const current = levels[level - 1];
  const next = levels[level];
  const [open, setOpen] = useState(false);
  const [picked, setSelected] = useState<number | null>(null);
  // Until a tab is picked, show the current level, which arrives after loading.
  const selected = picked ?? level - 1;
  const shown = levels[selected];

  return (
    <Card>
      <Text style={text.label}>ESTAMPILLA DE MAESTRÍA</Text>
      <View style={styles.row}>
        <Text style={text.heading}>
          Nivel {level} · {current.name}
        </Text>
        <Pressable accessibilityRole="button" onPress={() => setOpen(true)} hitSlop={12}>
          <Text style={styles.link}>Ver evolución</Text>
        </Pressable>
      </View>
      <View style={styles.summary}>
        <Stamp level={current} edge={colors.surface} />
        <View style={styles.details}>
          <Text style={text.body}>{current.description}</Text>
          {next && (
            <>
              <Text style={text.label}>
                SIGUIENTE: {next.name.toUpperCase()} · {completed}/{next.sections} SECCIONES
              </Text>
              <ProgressBar value={completed / next.sections} color={current.color} />
            </>
          )}
        </View>
      </View>

      <Sheet title="Evolución de la estampilla" visible={open} onClose={() => setOpen(false)}>
        <View style={styles.tabs}>
          {levels.map((item, i) => (
            <Pressable
              key={item.name}
              accessibilityRole="tab"
              accessibilityState={{ selected: i === selected }}
              onPress={() => setSelected(i)}
              style={[styles.tab, i === selected && styles.tabSelected]}
            >
              <Text style={[text.label, i === selected && { color: colors.onAccent }]}>NV.{i + 1}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.preview}>
          <Stamp level={shown} size={150} edge={colors.surface} />
          <Text style={text.heading}>{shown.name}</Text>
          <Text style={text.label}>{selected < level ? 'DESBLOQUEADA' : `REQUIERE ${shown.sections} SECCIONES`}</Text>
          <Text style={text.body}>{shown.description}</Text>
        </View>
      </Sheet>
    </Card>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm },
  link: { ...text.body, color: colors.accent },
  summary: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm },
  details: { flex: 1, gap: spacing.sm },
  tabs: { flexDirection: 'row', gap: spacing.sm },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: radius.pill, backgroundColor: colors.raised },
  tabSelected: { backgroundColor: colors.accent },
  preview: { alignItems: 'center', gap: spacing.sm },
});
