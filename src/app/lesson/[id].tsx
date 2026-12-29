import { router, Stack, useLocalSearchParams } from 'expo-router';

import { lessons } from '@/content';
import { LessonPlayer } from '@/features/lessons/LessonPlayer';
import { LessonView } from '@/features/lessons/LessonView';
import { Simulator } from '@/features/simulator/Simulator';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = lessons.find((item) => item.id === id);
  return (
    <>
      <Stack.Screen options={{ title: lesson?.title ?? 'Lección', headerShown: lesson?.status !== 'ready' }} />
      {lesson?.status === 'ready' ? (
        <LessonPlayer
          lesson={lesson}
          renderSimulator={(scenario) => <Simulator scenario={scenario} />}
          onDone={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
      ) : (
        <LessonView id={id} />
      )}
    </>
  );
}
