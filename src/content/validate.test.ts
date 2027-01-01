import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { validateSection } from './validate.ts';

const courses = new URL('./courses/', import.meta.url);
const read = (path: string) => JSON.parse(readFileSync(new URL(path, courses), 'utf8'));

const question = { prompt: '¿Qué haces?', options: ['Una', 'Otra'], answer: 1, why: 'Porque sí.' };
const screen = (role: string, body = 'x') => ({ type: 'text', role, body });
const decide = { type: 'decide', question };
const ready = {
  id: 'sample',
  title: 'Sample',
  summary: 'Sample section.',
  status: 'ready',
  screens: [screen('problem'), screen('how'), decide, decide, screen('bridge')],
};

test('accepts a complete section', () => {
  assert.deepEqual(validateSection(ready), []);
});

test('rejects an incomplete or badly written section', () => {
  const broken = {
    ...ready,
    screens: [screen('how', 'x'.repeat(221)), { type: 'guess', question: { ...question, answer: 2 } }, decide, screen('how'), screen('bridge')],
  };
  assert.deepEqual(validateSection(broken), [
    'screens[0].body: longer than 220 characters',
    'screens[1].question.answer: must be the index of an option',
    'screens: the first one is the problem',
    'screens: needs exactly 2 decide questions',
  ]);
});

test('a challenge asks for more decisions', () => {
  assert.deepEqual(validateSection({ ...ready, challenge: true }), ['screens: a challenge needs 3 to 6 decide questions']);
  assert.deepEqual(validateSection({ ...ready, challenge: true, screens: [...ready.screens.slice(0, 2), decide, decide, decide, screen('bridge')] }), []);
});

test('an exercise of ordering needs a text for every step', () => {
  const step = { from: 0, to: 1, label: 'pide', text: 'Ana pide' };
  const exercise = { prompt: 'Ordena', actors: ['Ana', 'API'], steps: [step, step, { ...step, text: '' }], why: 'Así.' };
  const screens = [screen('problem'), { type: 'order', exercise }, decide, decide, screen('bridge')];
  assert.deepEqual(validateSection({ ...ready, screens }), ['screens[1].exercise.steps[2].text: missing text']);
});

test('checks the arrows of a C4 drawing and the actors of a sequence', () => {
  const box = { id: 'api', icon: 'server', name: 'API', tech: 'Node.js' };
  const c4 = { kind: 'c4', rows: [[box], [{ ...box, id: 'db' }]], arrows: [{ from: 'api', to: 'no', label: 'lee' }] };
  const sequence = { kind: 'sequence', actors: ['Ana', 'API'], messages: [{ from: 0, to: 0, label: 'hola' }] };
  const screens = [{ ...screen('problem'), drawing: c4 }, { ...decide, drawing: sequence }, decide, screen('how'), screen('bridge')];
  assert.deepEqual(validateSection({ ...ready, screens }), [
    'screens[0].drawing.arrows[0]: unknown box',
    'screens[1].drawing.messages[0]: needs two different actors',
  ]);
});

test('bars need a size and a text', () => {
  const drawing = { kind: 'bars', bars: [{ label: '99%', value: 10, text: '3 días' }, { label: '99,9%', value: 0, text: '' }] };
  const screens = [{ ...screen('problem'), drawing }, decide, decide, screen('how'), screen('bridge')];
  assert.deepEqual(validateSection({ ...ready, screens }), [
    'screens[0].drawing.bars[1].text: missing text',
    'screens[0].drawing.bars[1].value: must be above 0',
  ]);
});

test('every section file is valid and belongs to one topic', () => {
  for (const course of readdirSync(courses)) {
    const files = readdirSync(new URL(`${course}/`, courses)).filter((file) => file !== 'course.json');
    const listed: string[] = read(`${course}/course.json`).topics.flatMap((topic: { sections: string[] }) => topic.sections);
    assert.deepEqual(files.map((file) => file.replace('.json', '')).sort(), [...listed].sort(), course);

    for (const file of files) {
      const section = read(`${course}/${file}`);
      assert.equal(`${section.id}.json`, file);
      assert.deepEqual(validateSection(section), [], file);
    }
  }
});

test('no two questions share a prompt, which identifies them in the saved progress', () => {
  const prompts: string[] = [];
  for (const course of readdirSync(courses)) {
    for (const file of readdirSync(new URL(`${course}/`, courses)).filter((name) => name !== 'course.json')) {
      const section = read(`${course}/${file}`);
      for (const item of section.screens ?? []) if (item.question) prompts.push(item.question.prompt);
    }
  }
  assert.equal(new Set(prompts).size, prompts.length);
});
