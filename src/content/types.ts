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
  weighted?: boolean;
};

/** A C4 drawing: rows of boxes and one-way labelled arrows. */
export type C4Spec = {
  kind: 'c4';
  rows: { id: string; icon: 'users' | 'balancer' | 'server' | 'database' | 'cache'; name: string; tech: string; down?: boolean }[][];
  arrows: { from: string; to: string; label: string }[];
  /** Where the boxes run (a deployment node), around rows `from` to `to`. */
  frame?: { label: string; from: number; to: number };
};

/** A sequence diagram; `from` and `to` are positions in `actors`. */
export type SequenceSpec = {
  kind: 'sequence';
  actors: string[];
  messages: { from: number; to: number; label: string; reply?: boolean }[];
};

/** Amounts compared to scale, such as time down per year. */
export type BarsSpec = {
  kind: 'bars';
  bars: { label: string; value: number; text: string; bad?: boolean }[];
};

export type DrawingSpec = ClusterSpec | C4Spec | SequenceSpec | BarsSpec;

/** Tap the messages of a sequence in order. `steps` are written in the right order. */
export type OrderExercise = {
  prompt: string;
  actors: string[];
  steps: (SequenceSpec['messages'][number] & { text: string })[];
  why: string;
};

/** One way of configuring a tool: the code, the line that matters and its effect. */
export type ConfigVariant = { label: string; code: string[]; mark: number; drawing: ClusterSpec };

export type Screen =
  | { type: 'text'; role: 'problem' | 'analogy' | 'how' | 'tradeoff' | 'bridge'; body: string; drawing?: DrawingSpec; config?: ConfigVariant[] }
  | { type: 'guess' | 'decide'; question: Question; drawing?: DrawingSpec }
  | { type: 'order'; exercise: OrderExercise }
  | { type: 'simulator'; scenario: Simulator };

export type SectionBody = {
  /** A topic's final case: more decisions than a normal section. */
  challenge?: boolean;
  screens: Screen[];
  deepDive?: { cards: string[]; interview: string };
};

/** One section of a topic: 3 to 4 minutes about one idea. */
export type Section = { id: string; title: string; summary: string } & (
  | { status: 'draft' }
  | ({ status: 'ready' } & SectionBody)
);

export type Topic = { id: string; title: string; summary: string; sections: string[] };
