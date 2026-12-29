import type { GlyphName } from '@/features/lessons/Glyph';
import type { ClusterSpec, LessonBody, Question, Simulator } from '@/content/types';

export type Step =
  | { kind: 'text'; label: string; body: string; drawing?: ClusterSpec; glyph?: GlyphName }
  | { kind: 'question'; label: string; question: Question }
  | { kind: 'simulator'; label: string; scenario: Simulator }
  | { kind: 'done'; label: string };

/** A ready lesson as one screen per step, in the order of docs/teaching-style.md. */
export function toSteps(lesson: LessonBody): Step[] {
  const { diagrams } = lesson;
  return [
    { kind: 'text', label: 'EL PROBLEMA', body: lesson.problem, drawing: diagrams?.problem },
    { kind: 'text', label: 'PIÉNSALO ASÍ', body: lesson.analogy, glyph: 'idea' },
    { kind: 'question', label: 'ADIVINA', question: lesson.guess },
    ...lesson.how.map((body, i): Step => ({ kind: 'text', label: 'CÓMO FUNCIONA', body, drawing: diagrams?.how[i] })),
    { kind: 'simulator', label: 'ROMPE EL SISTEMA', scenario: lesson.simulator },
    { kind: 'text', label: 'LO QUE CUESTA', body: lesson.tradeoff, glyph: 'cost' },
    ...lesson.questions.map((question): Step => ({ kind: 'question', label: 'DECIDE', question })),
    { kind: 'text', label: 'LO QUE SIGUE', body: lesson.bridge, glyph: 'next' },
    ...(lesson.deepDive
      ? [
          ...lesson.deepDive.cards.map((body): Step => ({ kind: 'text', label: 'A FONDO', body, glyph: 'deep' })),
          { kind: 'text', label: 'PREGUNTA DE ENTREVISTA', body: lesson.deepDive.interview, glyph: 'interview' } as Step,
        ]
      : []),
    { kind: 'done', label: 'LECCIÓN COMPLETADA' },
  ];
}
