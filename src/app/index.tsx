import { Stack } from 'expo-router';

import { LessonList } from '@/features/lessons/LessonList';

export default function HomeScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Lulo' }} />
      <LessonList />
    </>
  );
}
