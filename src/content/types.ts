// The format is explained in docs/lesson-format.md and enforced by validate.ts.
export type Question = {
  prompt: string;
  options: string[];
  /** Index of the right option. */
  answer: number;
  why: string;
};

export type Simulator = {
  task: string;
  trafficRps: number;
  servers: number;
  capacityRps: number;
};

/** Servers drawn for a screen; `down` lists fallen ones, starting at 0. */
export type ClusterSpec = { trafficRps: number; capacityRps: number; servers: number; down?: number[]; view?: 'entry' | 'turns' | 'health' };

export type LessonBody = {
  problem: string;
  analogy: string;
  guess: Question;
  how: string[];
  simulator: Simulator;
  tradeoff: string;
  questions: Question[];
  bridge: string;
  /** Optional drawings for the problem screen and the three `how` cards. */
  diagrams?: { problem: ClusterSpec; how: ClusterSpec[] };
  deepDive?: { cards: string[]; interview: string };
};

export type Lesson = { id: string; title: string; summary: string } & (
  | { status: 'draft' }
  | ({ status: 'ready' } & LessonBody)
);
