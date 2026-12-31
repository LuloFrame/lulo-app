import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { intensity, toWeeks } from '@/engine/activity';
import { history } from '@/engine/progress';
import { useProgress } from '@/lib/progress';
import { colors, spacing, text } from '@/ui/theme';

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const OPACITY = [1, 0.3, 0.5, 0.75, 1];
const DAY_MS = 24 * 60 * 60 * 1000;

const shade = (lessons: number) => {
  const step = intensity(lessons);
  return { backgroundColor: step === 0 ? colors.raised : colors.good, opacity: OPACITY[step] };
};

const label = (day: number, count: number) => {
  const date = new Date(day);
  return `${date.getUTCDate()} de ${MONTHS[date.getUTCMonth()]} · ${count} ${count === 1 ? 'lección' : 'lecciones'}`;
};

export function ActivityGrid() {
  const { firstDay, lessons, todayIndex } = history(useProgress(), new Date());
  const [selected, setSelected] = useState(todayIndex);
  const labelAt = (index: number) => label(firstDay + index * DAY_MS, lessons[index]);
  const weeks = toWeeks(lessons.map((count, index) => ({ count, index })));
  const total = lessons.reduce((sum, count) => sum + count, 0);

  return (
    <View style={styles.activity}>
      <Text style={text.label}>CONTRIBUCIONES DE ESTUDIO</Text>
      <Text style={text.heading}>
        {total} lecciones en {weeks.length} semanas
      </Text>
      <View style={styles.grid}>
        {weeks.map((week) => (
          <View key={week[0].index} style={styles.week}>
            {week.map(({ count, index }) => (
              <Pressable
                key={index}
                accessibilityRole="button"
                accessibilityLabel={labelAt(index)}
                onPress={() => setSelected(index)}
                style={[styles.cell, shade(count), index === selected && styles.selected]}
              />
            ))}
          </View>
        ))}
      </View>
      <View style={styles.footer}>
        <Text style={text.label}>{labelAt(selected)}</Text>
        <View style={styles.legend}>
          {[0, 1, 2, 4, 6].map((count) => (
            <View key={count} style={[styles.swatch, shade(count)]} />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  activity: { gap: spacing.sm },
  grid: { flexDirection: 'row', gap: 3, marginTop: spacing.sm },
  week: { gap: 3 },
  cell: { width: 11, height: 11, borderRadius: 2 },
  selected: { borderWidth: 1.5, borderColor: colors.ink },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.sm },
  legend: { flexDirection: 'row', gap: 3 },
  swatch: { width: 10, height: 10, borderRadius: 2 },
});
