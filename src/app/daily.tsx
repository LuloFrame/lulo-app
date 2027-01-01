import { router, Stack } from 'expo-router';
import { useState } from 'react';

import { sections } from '@/content';
import type { Screen } from '@/content/types';
import { pick } from '@/engine/daily';
import { LessonPlayer } from '@/features/lessons/LessonPlayer';
import { recordDaily, useProgress } from '@/lib/progress';

export default function DailyScreen() {
  const progress = useProgress();
  // Chosen once, so finishing does not swap the questions on screen.
  const [screens] = useState(() => {
    const ready = sections.filter((section) => section.status === 'ready');
    const finished = ready.filter((section) => progress.sections[section.id]);
    const pool = (finished.length > 0 ? finished : ready.slice(0, 1))
      .flatMap((section): Screen[] => section.screens)
      .filter((screen) => screen.type === 'decide' || screen.type === 'guess');
    const today = new Date();
    const round = progress.challenges?.[today.toLocaleDateString('sv')] ?? 0;
    return pick(pool.length, today, round).map((i): Screen => ({ ...pool[i], type: 'decide' }) as Screen);
  });

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <LessonPlayer
        lesson={{ screens }}
        renderSimulator={() => null}
        onComplete={() => recordDaily()}
        onDone={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
    </>
  );
}
