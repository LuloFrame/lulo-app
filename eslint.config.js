// Lint rules, including the folder boundaries described in docs/architecture.md.
const { readdirSync } = require('node:fs');
const { defineConfig } = require('eslint/config');
const expo = require('eslint-config-expo/flat');

const restrict = (files, regex, message) => ({
  files,
  rules: { 'no-restricted-imports': ['error', { patterns: [{ regex, message }] }] },
});

const features = readdirSync('src/features', { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

module.exports = defineConfig([
  expo,
  { ignores: ['dist/*'] },
  ...features.map((name) =>
    restrict(
      [`src/features/${name}/**`],
      `^@/(app/|features/(?!${name}/))|^\\.\\./`,
      'A feature does not import from app or another feature. Use the @/ alias across folders.',
    ),
  ),
  restrict(
    ['src/engine/**', 'src/content/**'],
    '^@/|^react($|[-/])|^expo($|[-/])|(^|/)(app|features|ui|lib)/',
    'engine and content import nothing from other folders, React or Expo.',
  ),
  restrict(
    ['src/ui/**', 'src/lib/**'],
    '(^@/|(^|/)\\.\\./)(app|features)/',
    'ui and lib do not import from app or features.',
  ),
]);
