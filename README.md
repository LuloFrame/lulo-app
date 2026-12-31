# lulo-app

Mobile app to learn system design in short lessons. Each lesson follows one loop:

**Watch** (reel) → **Break** (simulator) → **Decide** (challenge) → **Review**

## Stack

- Expo (SDK 58), React Native, TypeScript and Expo Router.
- Lessons in JSON, versioned in the repo.
- Simulation engine in pure TypeScript.
- No backend at first.

## Getting started

Requires Node 22.18 or later.

```
npm install
git config core.hooksPath .githooks   # once per clone
npm start                             # open with Expo
npm test                              # simulation engine
npm run typecheck
npm run lint                          # includes folder boundaries
```

## Folders

```
src/
  app/         screens and navigation
  features/    one folder per capability
  engine/      simulation, no React or Expo
  content/     lessons and their types
  ui/          shared components and theme
  lib/         storage and integrations
assets/        icons, fonts, videos
docs/          architecture and decisions
```

Dependency rules and decisions: [docs/architecture.md](docs/architecture.md).
Code and Git conventions: [CLAUDE.md](CLAUDE.md).

## Roadmap

1. Project foundation.
2. Lesson format and first complete lesson: load balancer.
3. Web build and Android APK for free testing.
4. Caching and database replicas.
5. Review, streak and profile.

Accounts, leagues and payments are out of the MVP. App Store release waits for an Apple developer account.

## Android test build

Builds an installable APK in the Expo cloud. It needs a free Expo account.

```
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```
