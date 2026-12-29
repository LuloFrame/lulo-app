import { Stack, useLocalSearchParams } from 'expo-router';

import { LessonView } from '@/features/lessons/LessonView';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <>
      <Stack.Screen options={{ title: 'Lección' }} />
      <LessonView id={id} />
    </>
  );
}
