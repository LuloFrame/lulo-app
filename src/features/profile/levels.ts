import { colors } from '@/ui/theme';

type Point = [number, number];

/** Each stamp draws a bigger system: nodes and the links between them, on a 100x100 grid. */
export type Level = {
  name: string;
  sections: number;
  color: string;
  description: string;
  nodes: Point[];
  links: [number, number][];
};

export const levels: Level[] = [
  {
    name: 'Aprendiz',
    sections: 0,
    color: colors.muted,
    description: 'Un solo servidor.',
    nodes: [[50, 50]],
    links: [],
  },
  {
    name: 'Constructor',
    sections: 3,
    color: colors.accent,
    description: 'Cliente, servidor y base de datos.',
    nodes: [[50, 18], [50, 50], [50, 82]],
    links: [[0, 1], [1, 2]],
  },
  {
    name: 'Arquitecto',
    sections: 6,
    color: colors.mastery,
    description: 'Un balanceador que reparte entre tres servidores.',
    nodes: [[50, 22], [20, 72], [50, 72], [80, 72]],
    links: [[0, 1], [0, 2], [0, 3]],
  },
  {
    name: 'Maestro',
    sections: 8,
    color: colors.warn,
    description: 'Balanceo, réplicas y una base de datos compartida.',
    nodes: [[50, 12], [22, 42], [78, 42], [22, 72], [78, 72], [50, 90]],
    links: [[0, 1], [0, 2], [1, 3], [2, 4], [1, 4], [2, 3], [3, 5], [4, 5]],
  },
];

/** The level reached with this many finished sections, from 1. */
export const levelFor = (completed: number) => levels.filter((level) => completed >= level.sections).length;
