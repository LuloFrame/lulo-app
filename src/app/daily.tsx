import { router, Stack } from 'expo-router';
import { useState } from 'react';

import { sections } from '@/content';
import type { Screen } from '@/content/types';
import { plan } from '@/engine/daily';
import { dateKey } from '@/engine/progress';
import { LessonPlayer } from '@/features/lessons/LessonPlayer';
import { questionsOf } from '@/features/lessons/questions';
import { recordAnswer, recordDaily, useProgress } from '@/lib/progress';

export default function DailyScreen() {
  const progress = useProgress();
  // Chosen once, so finishing does not swap the questions on screen.
  const [screens] = useState(() => {
    const finished = sections.filter((section) => progress.sections[section.id]);
    const questions = questionsOf(finished.length > 0 ? finished : sections.slice(0, 1));
    const byPrompt = new Map(questions.map((item) => [item.question.prompt, item]));
    const today = new Date();
    const round = progress.challenges?.[dateKey(today)] ?? 0;
    return plan([...byPrompt.keys()], progress, today, round).map((prompt): Screen => ({ type: 'decide', ...byPrompt.get(prompt)! }));
  });

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <LessonPlayer
        onAnswer={recordAnswer}
        lesson={{ screens }}
        renderSimulator={() => null}
        onComplete={() => recordDaily()}
        onDone={() => (router.canGoBack() ? router.back() : router.replace('/'))}
      />
    </>
  );
}
