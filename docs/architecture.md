# Architecture

## Folders

```
src/
  app/         Screens and navigation (Expo Router). Wiring only, no logic.
  features/    One folder per capability.
  engine/      Pure TypeScript calculations: simulation, streak, XP. No React or Expo.
  content/     Lessons in JSON and their types.
  ui/          Shared components and theme.
  lib/         Storage and external integrations.
assets/        Icons, fonts, videos.
docs/          Decisions.
scripts/       Repository tooling.
```

Features, each created when it has code:

| Feature      | Holds                                  |
|--------------|----------------------------------------|
| `profile`    | header, streak, stamp, activity grid   |
| `lessons`    | list, lesson view, course progress     |
| `simulator`  | Break step: tappable diagram           |
| `challenges` | Decide step                            |
| `review`     | Review step: spaced repetition         |

Inside a feature, files stay flat. Add `components/` or `hooks/` only past about six files. No `index.ts` barrels.

## Allowed dependencies

```
app -> features -> engine, content, ui, lib
```

- `engine` and `content` import nothing from the other folders.
- A feature does not import from another one. Shared code moves down to `ui`, `lib` or `engine`.
- Inside `engine`, relative imports keep the `.ts` extension so `node --test` can resolve them.
- `npm run lint` enforces these rules, and CI runs it.

## A level

Watch (reel) -> Break (simulator) -> Decide (challenge) -> Review.

## Decisions

- Expo (SDK 58) with Expo Router: one codebase for iOS and Android.
- No backend at first: progress stays on the phone.
- Content is versioned in the repo.
- Engine tests use `node --test`, with no extra dependencies.

## Open questions

- Where videos are hosted (inside the app or on a CDN).
- Full lesson format (diagram nodes, challenges, questions).
