import { Text, View } from 'react-native';

import { stats } from '@/engine/progress';
import { useProgress } from '@/lib/progress';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { spacing, text } from '@/ui/theme';

/** The one clear thing to do each day. */
export function DailyCard({ due, onStart }: { due: number; onStart: () => void }) {
  const { challengeToday } = stats(useProgress(), new Date());

  return (
    <Card>
      <View style={{ gap: spacing.sm }}>
        <Text style={text.label}>RETO DE HOY · 3 MIN</Text>
        <Text style={text.heading}>{challengeToday ? 'Reto cumplido ✓' : due > 0 ? `Tienes ${due} por repasar` : 'Tres preguntas de lo que has visto'}</Text>
        <Button
          variant={challengeToday ? 'secondary' : 'primary'}
          label={challengeToday ? 'Otra ronda' : 'Empezar'}
          onPress={onStart}
        />
      </View>
    </Card>
  );
}
