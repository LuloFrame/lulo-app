import { Stack, useLocalSearchParams } from 'expo-router';

import { TopicView } from '@/features/lessons/TopicView';

export default function TopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <>
      <Stack.Screen options={{ title: 'Tema' }} />
      <TopicView id={id} />
    </>
  );
}
