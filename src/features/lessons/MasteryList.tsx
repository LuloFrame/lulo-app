import { Text, View } from 'react-native';

import { sections, topics } from '@/content';
import { mastery } from '@/engine/review';
import { questionsOf } from '@/features/lessons/questions';
import { useProgress } from '@/lib/progress';
import { Card } from '@/ui/Card';
import { ProgressBar } from '@/ui/ProgressBar';
import { colors, spacing, text } from '@/ui/theme';

/** Mastery of each topic that already has sections. */
export function MasteryList() {
  const progress = useProgress();

  return (
    <Card>
      <View style={{ gap: spacing.md }}>
        {topics
          .filter((topic) => topic.sections.length > 0)
          .map((topic) => {
            const own = sections.filter((section) => topic.sections.includes(section.id));
            const value = mastery(questionsOf(own).map((item) => item.question.prompt), progress);
            return (
              <View key={topic.id} style={{ gap: spacing.sm }}>
                <Text style={text.heading}>
                  {topic.title} · {Math.round(value * 100)}%
                </Text>
                <ProgressBar value={value} color={colors.mastery} />
              </View>
            );
          })}
        <Text style={text.body}>Sube cuando aciertas de nuevo otro día.</Text>
      </View>
    </Card>
  );
}
