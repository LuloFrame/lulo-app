import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

import { validateLesson } from './validate.ts';

const courses = new URL('./courses/', import.meta.url);
const read = (path: string) => JSON.parse(readFileSync(new URL(path, courses), 'utf8'));

const question = { prompt: '¿Qué haces?', options: ['Una', 'Otra'], answer: 1, why: 'Porque sí.' };
const ready = {
  id: 'sample',
  title: 'Sample',
  summary: 'Sample lesson.',
  status: 'ready',
  problem: 'p',
  analogy: 'a',
  guess: question,
  how: ['1', '2', '3'],
  simulator: { task: 't', trafficRps: 300, servers: 1, capacityRps: 100 },
  tradeoff: 't',
  questions: [question, question],
  bridge: 'b',
};

test('accepts a complete lesson', () => {
  assert.deepEqual(validateLesson(ready), []);
});

test('rejects an incomplete or badly written lesson', () => {
  const broken = { ...ready, problem: 'x'.repeat(221), how: ['1'], guess: { ...question, answer: 2 } };
  assert.deepEqual(validateLesson(broken), [
    'problem: longer than 220 characters',
    'guess.answer: must be the index of an option',
    'how: needs 3 items',
  ]);
});

test('every lesson file is valid and listed in its course', () => {
  for (const course of readdirSync(courses)) {
    const files = readdirSync(new URL(`${course}/`, courses)).filter((file) => file !== 'course.json');
    const listed: string[] = read(`${course}/course.json`).lessons;
    assert.deepEqual(files.map((file) => file.replace('.json', '')).sort(), [...listed].sort(), course);

    for (const file of files) {
      const lesson = read(`${course}/${file}`);
      assert.equal(`${lesson.id}.json`, file);
      assert.deepEqual(validateLesson(lesson), [], file);
    }
  }
});
