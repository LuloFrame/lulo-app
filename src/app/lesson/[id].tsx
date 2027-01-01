import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';

import { sections } from '@/content';
import { LessonPlayer } from '@/features/lessons/LessonPlayer';
import { Simulator } from '@/features/simulator/Simulator';
import { recordAnswer, recordSection } from '@/lib/progress';
import { spacing, text } from '@/ui/theme';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const section = sections.find((item) => item.id === id);

  if (section?.status !== 'ready') {
    return <Text style={[text.body, { padding: spacing.md }]}>Esta sección aún no está lista.</Text>;
  }

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <LessonPlayer
        lesson={section}
        renderSimulator={(scenario) => <Simulator scenario={scenario} />}
        onComplete={(correct, total) => recordSection(section.id, correct, total)}
        onAnswer={recordAnswer}
        onDone={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
    </>
  );
}
