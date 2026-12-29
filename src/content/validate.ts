/** Longest text that fits one screen without scrolling. */
export const MAX_SCREEN_CHARS = 220;

type Data = Record<string, unknown>;

const isObject = (value: unknown): value is Data => typeof value === 'object' && value !== null && !Array.isArray(value);

/** Returns every problem found in a lesson file. An empty list means it is valid. */
export function validateLesson(lesson: unknown): string[] {
  if (!isObject(lesson)) return ['lesson: must be an object'];
  const errors: string[] = [];

  const text = (value: unknown, path: string, max = MAX_SCREEN_CHARS) => {
    if (typeof value !== 'string' || value.trim() === '') errors.push(`${path}: missing text`);
    else if (value.length > max) errors.push(`${path}: longer than ${max} characters`);
  };
  const list = (value: unknown, path: string, min: number, max: number): unknown[] => {
    if (Array.isArray(value) && value.length >= min && value.length <= max) return value;
    errors.push(`${path}: needs ${min === max ? min : `${min} to ${max}`} items`);
    return [];
  };
  const question = (value: unknown, path: string) => {
    if (!isObject(value)) return errors.push(`${path}: missing question`);
    text(value.prompt, `${path}.prompt`);
    text(value.why, `${path}.why`);
    const options = list(value.options, `${path}.options`, 2, 4);
    options.forEach((option, i) => text(option, `${path}.options[${i}]`, 80));
    if (!Number.isInteger(value.answer) || (value.answer as number) < 0 || (value.answer as number) >= options.length) {
      errors.push(`${path}.answer: must be the index of an option`);
    }
  };

  text(lesson.id, 'id', 60);
  text(lesson.title, 'title', 60);
  text(lesson.summary, 'summary');
  if (lesson.status === 'draft') return errors;
  if (lesson.status !== 'ready') return [...errors, 'status: must be "draft" or "ready"'];

  for (const key of ['problem', 'analogy', 'tradeoff', 'bridge']) text(lesson[key], key);
  question(lesson.guess, 'guess');
  list(lesson.how, 'how', 3, 3).forEach((card, i) => text(card, `how[${i}]`));
  list(lesson.questions, 'questions', 2, 2).forEach((item, i) => question(item, `questions[${i}]`));

  const simulator = lesson.simulator;
  if (!isObject(simulator)) errors.push('simulator: missing scenario');
  else {
    text(simulator.task, 'simulator.task');
    for (const key of ['trafficRps', 'servers', 'capacityRps']) {
      if (!(typeof simulator[key] === 'number' && simulator[key] > 0)) errors.push(`simulator.${key}: must be above 0`);
    }
  }

  if (lesson.diagrams !== undefined) {
    const diagrams = isObject(lesson.diagrams) ? lesson.diagrams : {};
    const drawing = (value: unknown, path: string) => {
      const ok = isObject(value) && ['trafficRps', 'capacityRps', 'servers'].every((key) => (value[key] as number) > 0);
      if (!ok) errors.push(`${path}: needs trafficRps, capacityRps and servers above 0`);
    };
    drawing(diagrams.problem, 'diagrams.problem');
    list(diagrams.how, 'diagrams.how', 3, 3).forEach((item, i) => drawing(item, `diagrams.how[${i}]`));
  }

  if (lesson.deepDive !== undefined) {
    const deep = isObject(lesson.deepDive) ? lesson.deepDive : {};
    list(deep.cards, 'deepDive.cards', 1, 4).forEach((card, i) => text(card, `deepDive.cards[${i}]`));
    text(deep.interview, 'deepDive.interview');
  }
  return errors;
}
