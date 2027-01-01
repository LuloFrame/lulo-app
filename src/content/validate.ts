/** Longest text that fits one screen without scrolling. */
export const MAX_SCREEN_CHARS = 220;
const ROLES = ['problem', 'analogy', 'how', 'tradeoff', 'bridge'];

type Data = Record<string, unknown>;

const isObject = (value: unknown): value is Data => typeof value === 'object' && value !== null && !Array.isArray(value);

/** Returns every problem found in a section file. An empty list means it is valid. */
export function validateSection(section: unknown): string[] {
  if (!isObject(section)) return ['section: must be an object'];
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

  text(section.id, 'id', 60);
  text(section.title, 'title', 60);
  text(section.summary, 'summary');
  if (section.status === 'draft') return errors;
  if (section.status !== 'ready') return [...errors, 'status: must be "draft" or "ready"'];

  const cluster = (value: unknown, path: string) => {
    const ok = isObject(value) && ['trafficRps', 'capacityRps', 'servers'].every((key) => (value[key] as number) > 0);
    if (!ok) errors.push(`${path}: needs trafficRps, capacityRps and servers above 0`);
    for (const key of ['capacities', 'connections']) {
      const values = isObject(value) ? value[key] : undefined;
      if (values !== undefined && !(Array.isArray(values) && values.length === (value as Data).servers)) {
        errors.push(`${path}.${key}: needs one value per server`);
      }
    }
  };
  const c4 = (value: Data, path: string) => {
    const boxes = list(value.rows, `${path}.rows`, 2, 4).flatMap((row, i) => list(row, `${path}.rows[${i}]`, 1, 3)) as Data[];
    boxes.forEach((box) => {
      text(box.name, `${path}.name`, 18);
      text(box.tech, `${path}.tech`, 20);
    });
    const ids = boxes.map((box) => box.id);
    list(value.arrows, `${path}.arrows`, 1, 8).forEach((arrow, i) => {
      const item = arrow as Data;
      text(item.label, `${path}.arrows[${i}].label`, 18);
      if (!ids.includes(item.from) || !ids.includes(item.to)) errors.push(`${path}.arrows[${i}]: unknown box`);
    });
  };
  const sequence = (value: Data, path: string) => {
    const actors = list(value.actors, `${path}.actors`, 2, 4);
    actors.forEach((actor, i) => text(actor, `${path}.actors[${i}]`, 12));
    const exists = (n: unknown) => Number.isInteger(n) && (n as number) >= 0 && (n as number) < actors.length;
    list(value.messages, `${path}.messages`, 1, 7).forEach((message, i) => {
      const item = message as Data;
      text(item.label, `${path}.messages[${i}].label`, 14);
      if (!exists(item.from) || !exists(item.to) || item.from === item.to) {
        errors.push(`${path}.messages[${i}]: needs two different actors`);
      }
    });
  };
  const bars = (value: Data, path: string) => {
    list(value.bars, `${path}.bars`, 2, 4).forEach((bar, i) => {
      const item = bar as Data;
      text(item.label, `${path}.bars[${i}].label`, 18);
      text(item.text, `${path}.bars[${i}].text`, 14);
      if (!((item.value as number) > 0)) errors.push(`${path}.bars[${i}].value: must be above 0`);
    });
  };
  const drawing = (value: unknown, path: string) => {
    if (isObject(value) && value.kind === 'c4') c4(value, path);
    else if (isObject(value) && value.kind === 'sequence') sequence(value, path);
    else if (isObject(value) && value.kind === 'bars') bars(value, path);
    else cluster(value, path);
  };

  const screens = list(section.screens, 'screens', 5, 10);
  screens.forEach((screen, i) => {
    const path = `screens[${i}]`;
    if (!isObject(screen)) return errors.push(`${path}: must be an object`);
    if (screen.type === 'text') {
      if (!ROLES.includes(screen.role as string)) errors.push(`${path}.role: must be one of ${ROLES.join(', ')}`);
      text(screen.body, `${path}.body`);
      if (screen.drawing !== undefined) drawing(screen.drawing, `${path}.drawing`);
      if (screen.config !== undefined) {
        list(screen.config, `${path}.config`, 2, 3).forEach((variant, n) => {
          const item = variant as Data;
          text(item.label, `${path}.config[${n}].label`, 18);
          const code = list(item.code, `${path}.config[${n}].code`, 1, 8);
          code.forEach((line) => text(line, `${path}.config[${n}].code`, 34));
          if (!code[item.mark as number]) errors.push(`${path}.config[${n}].mark: must be a line of the code`);
          cluster(item.drawing, `${path}.config[${n}].drawing`);
        });
      }
    } else if (screen.type === 'guess' || screen.type === 'decide') {
      question(screen.question, `${path}.question`);
      if (screen.drawing !== undefined) drawing(screen.drawing, `${path}.drawing`);
    } else if (screen.type === 'order') {
      const exercise = isObject(screen.exercise) ? screen.exercise : {};
      text(exercise.prompt, `${path}.exercise.prompt`);
      text(exercise.why, `${path}.exercise.why`);
      const steps = list(exercise.steps, `${path}.exercise.steps`, 3, 6) as Data[];
      steps.forEach((step, n) => text(step?.text, `${path}.exercise.steps[${n}].text`, 60));
      sequence({ actors: exercise.actors, messages: steps }, `${path}.exercise`);
    } else if (screen.type === 'simulator') {
      if (!isObject(screen.scenario)) return errors.push(`${path}.scenario: missing scenario`);
      text(screen.scenario.task, `${path}.scenario.task`);
      cluster(screen.scenario, `${path}.scenario`);
    } else errors.push(`${path}.type: unknown`);
  });

  if (screens.length > 0) {
    const [first, last] = [screens[0], screens[screens.length - 1]] as Data[];
    if (first?.role !== 'problem') errors.push('screens: the first one is the problem');
    if (last?.role !== 'bridge') errors.push('screens: the last one is the bridge');
    const decides = screens.filter((screen) => (screen as Data)?.type === 'decide').length;
    if (section.challenge === true) {
      if (decides < 3 || decides > 6) errors.push('screens: a challenge needs 3 to 6 decide questions');
    } else if (decides !== 2) errors.push('screens: needs exactly 2 decide questions');
  }

  if (section.deepDive !== undefined) {
    const deep = isObject(section.deepDive) ? section.deepDive : {};
    list(deep.cards, 'deepDive.cards', 1, 4).forEach((card, i) => text(card, `deepDive.cards[${i}]`));
    text(deep.interview, 'deepDive.interview');
  }
  return errors;
}
