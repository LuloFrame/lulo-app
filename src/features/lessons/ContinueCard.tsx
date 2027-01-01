import { Text, View } from 'react-native';

import type { Section } from '@/content/types';
import { useProgress } from '@/lib/progress';
import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { spacing, text } from '@/ui/theme';

/** The next section still unfinished, one tap away. */
export function ContinueCard({ sections, onOpen }: { sections: Section[]; onOpen: (id: string) => void }) {
  const done = useProgress().sections;
  const next = sections.find((section) => section.status === 'ready' && !done[section.id]);
  if (!next) return null;

  return (
    <Card>
      <View style={{ gap: spacing.sm }}>
        <Text style={text.label}>{Object.keys(done).length > 0 ? 'CONTINÚA' : 'EMPIEZA AQUÍ'}</Text>
        <Text style={text.heading}>{next.title}</Text>
        <Text style={text.body}>{next.summary}</Text>
        <Button label="Abrir lección" onPress={() => onOpen(next.id)} />
      </View>
    </Card>
  );
}
