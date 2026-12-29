@AGENTS.md
@docs/architecture.md

# Conventions

## Language

- Everything in the repo is in English: code, comments, docs, branches, commits and PRs.
- User-facing app text and lesson content are in Spanish.

## Naming and files

- Components in `PascalCase.tsx` (`LessonView.tsx`).
- Other modules in lowercase (`load.ts`); tests next to the code (`load.test.ts`).
- Sections in `src/content/courses/<course>/` as `kebab-case.json`, named after their `id`. Format: `docs/lesson-format.md`.

## Code

- TypeScript in strict mode.
- Named exports. `export default` only for screens in `src/app/`.
- Imports across folders use the `@/` alias. Inside `src/engine/`, relative with `.ts`.
- Styles with `StyleSheet`; colors and spacing come from `src/ui/theme.ts`.
- Calculation logic goes in `src/engine/`, with its test.
- Create a folder when there is code for it, not before.

## Before you finish

```
npm run typecheck
npm run lint
npm test
```

## Git

- Never commit or push to `main`. Every change goes through a pull request.
- Branches: `<type>/<short-description>` in kebab-case, e.g. `feat/lesson-format`.
- Commits: [Conventional Commits](https://www.conventionalcommits.org), e.g. `feat: add lesson format`.
- Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`.
- One change per PR, ideally under 400 changed lines.
- To update a branch, use **Update with rebase** on the PR, then `git pull --rebase`. Never merge `main` into it; force pushes are blocked.
- Merge with **Rebase and merge** only, once CI is green. Each commit lands on `main`, so each one must make sense on its own.
