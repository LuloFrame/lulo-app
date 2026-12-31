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
  /** Servers of different sizes: the reader compares ways of splitting the traffic. */
  capacities?: number[];
  /** The reader compares where to keep the session. */
  sessions?: boolean;
};

/** Servers drawn for a screen; `down` lists fallen ones, starting at 0. */
export type ClusterSpec = {
  trafficRps: number;
  capacityRps: number;
  servers: number;
  down?: number[];
  view?: 'entry' | 'turns' | 'health' | 'weights' | 'connections' | 'local-session' | 'shared-session';
  capacities?: number[];
  connections?: number[];
};

export type Screen =
  | { type: 'text'; role: 'problem' | 'analogy' | 'how' | 'tradeoff' | 'bridge'; body: string; drawing?: ClusterSpec }
  | { type: 'guess' | 'decide'; question: Question }
  | { type: 'simulator'; scenario: Simulator };

export type SectionBody = {
  screens: Screen[];
  deepDive?: { cards: string[]; interview: string };
};

/** One section of a topic: 3 to 4 minutes about one idea. */
export type Section = { id: string; title: string; summary: string } & (
  | { status: 'draft' }
  | ({ status: 'ready' } & SectionBody)
);

export type Topic = { id: string; title: string; summary: string; sections: string[] };
