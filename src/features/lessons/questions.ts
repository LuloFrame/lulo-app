import type { DrawingSpec, Question, Section } from '@/content/types';

/** Every question of the ready sections. The prompt identifies it in the saved progress. */
export function questionsOf(sections: Section[]): { question: Question; drawing?: DrawingSpec }[] {
  return sections.flatMap((section) =>
    section.status === 'ready'
      ? section.screens.flatMap((screen) =>
          screen.type === 'decide' || screen.type === 'guess' ? [{ question: screen.question, drawing: screen.drawing }] : [],
        )
      : [],
  );
}
