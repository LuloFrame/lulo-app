import type { ClusterSpec, LessonBody, Question, Simulator } from '@/content/types';

export type Step =
  | { kind: 'text'; label: string; body: string; drawing?: ClusterSpec }
  | { kind: 'question'; label: string; question: Question }
  | { kind: 'simulator'; label: string; scenario: Simulator };

/** A ready lesson as one screen per step, in the order of docs/teaching-style.md. */
export function toSteps(lesson: LessonBody): Step[] {
  const { diagrams } = lesson;
  return [
    { kind: 'text', label: 'EL PROBLEMA', body: lesson.problem, drawing: diagrams?.problem },
    { kind: 'text', label: 'PIÉNSALO ASÍ', body: lesson.analogy },
    { kind: 'question', label: 'ADIVINA', question: lesson.guess },
    ...lesson.how.map((body, i): Step => ({ kind: 'text', label: 'CÓMO FUNCIONA', body, drawing: diagrams?.how[i] })),
    { kind: 'simulator', label: 'ROMPE EL SISTEMA', scenario: lesson.simulator },
    { kind: 'text', label: 'LO QUE CUESTA', body: lesson.tradeoff },
    ...lesson.questions.map((question): Step => ({ kind: 'question', label: 'DECIDE', question })),
    { kind: 'text', label: 'LO QUE SIGUE', body: lesson.bridge },
    ...(lesson.deepDive
      ? [
          ...lesson.deepDive.cards.map((body): Step => ({ kind: 'text', label: 'A FONDO', body })),
          { kind: 'text', label: 'PREGUNTA DE ENTREVISTA', body: lesson.deepDive.interview } as Step,
        ]
      : []),
  ];
}
