import type { ConfigVariant, DrawingSpec, OrderExercise, Question, Screen, SectionBody, Simulator } from '@/content/types';
import type { GlyphName } from '@/features/lessons/Glyph';

export type Step =
  | { kind: 'text'; label: string; body: string; drawing?: DrawingSpec; config?: ConfigVariant[]; glyph?: GlyphName }
  | { kind: 'question'; label: string; question: Question; drawing?: DrawingSpec }
  | { kind: 'order'; label: string; exercise: OrderExercise }
  | { kind: 'simulator'; label: string; scenario: Simulator }
  | { kind: 'done'; label: string };

const TEXT: Record<Extract<Screen, { type: 'text' }>['role'], { label: string; glyph?: GlyphName }> = {
  problem: { label: 'EL PROBLEMA' },
  analogy: { label: 'PIÉNSALO ASÍ', glyph: 'idea' },
  how: { label: 'CÓMO FUNCIONA' },
  tradeoff: { label: 'LO QUE CUESTA', glyph: 'cost' },
  bridge: { label: 'LO QUE SIGUE', glyph: 'next' },
};

function toStep(screen: Screen): Step {
  switch (screen.type) {
    case 'text':
      return { kind: 'text', ...TEXT[screen.role], body: screen.body, drawing: screen.drawing, config: screen.config };
    case 'order':
      return { kind: 'order', label: 'ORDENA', exercise: screen.exercise };
    case 'simulator':
      return { kind: 'simulator', label: screen.scenario.capacities || screen.scenario.sessions ? 'COMPARA' : 'ROMPE EL SISTEMA', scenario: screen.scenario };
    default:
      return { kind: 'question', label: screen.type === 'guess' ? 'ADIVINA' : 'DECIDE', question: screen.question, drawing: screen.drawing };
  }
}

/** A ready section as one step per screen, plus the optional deep dive and the ending. */
export function toSteps({ screens, deepDive }: SectionBody): Step[] {
  return [
    ...screens.map(toStep),
    ...(deepDive
      ? [
          ...deepDive.cards.map((body): Step => ({ kind: 'text', label: 'A FONDO', body, glyph: 'deep' })),
          { kind: 'text', label: 'PREGUNTA DE ENTREVISTA', body: deepDive.interview, glyph: 'interview' } as Step,
        ]
      : []),
    { kind: 'done', label: 'SECCIÓN COMPLETADA' },
  ];
}
