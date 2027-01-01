# Content format

A course has topics, a topic has sections, and each section is one JSON file in `src/content/courses/<course>/`. `npm test` rejects invalid files.

## Course

`course.json` holds `id`, `title` and `topics`. A topic is `id`, `title`, `summary` and `sections`: section ids in order. A topic without sections shows as coming soon.

## Section

A section starts as a draft, with only `id`, `status: "draft"`, `title` and `summary`. The file name is the `id`.

With `status: "ready"` it also needs `screens`, 5 to 10 of them, and may have `deepDive`.

| `type`      | Fields                                   |
|-------------|------------------------------------------|
| `text`      | `role`, `body`, optional `drawing`       |
| `guess`     | `question`, optional `drawing`           |
| `decide`    | `question`, optional `drawing`           |
| `order`     | `exercise`: `prompt`, `actors`, `steps` (3 to 6 messages in the right order, each with a `text` up to 60), `why` |
| `simulator` | `scenario`: `task`, `trafficRps`, `servers`, `capacityRps`, optional `capacities`, `sessions` |

- `role` is `problem`, `analogy`, `how`, `tradeoff` or `bridge`.
- The first screen is the `problem` and the last one the `bridge`.
- Exactly 2 `decide` screens, or 3 to 6 in a topic's final case (`challenge: true`).
- A `text` screen may have `config`: 2 or 3 variants (`label`, `code` lines up to 34, `mark` line, cluster `drawing`) that switch code and diagram together.
- In a `body`, words between `*asterisks*` are highlighted.
- A cluster `drawing` has `trafficRps`, `capacityRps`, `servers`, optional `down`, `capacities`, `connections` (one value per server) and `view` (`entry`, `turns`, `health`, `weights`, `connections`, `local-session` or `shared-session`).
- A `drawing` with `kind: "c4"` has `rows` of boxes (`id`, `icon`, `name`, `tech`), `arrows` (`from`, `to`, `label`) and an optional `frame` (`label`, `from`, `to` rows) for a deployment node. Every arrow is labelled. A box with `down: true` is drawn as fallen.
- A `drawing` with `kind: "bars"` has 2 to 4 `bars` (`label`, `value` above 0 that sets the length, `text` up to 14, optional `bad` in red), drawn to scale.
- A `drawing` with `kind: "sequence"` has 2 to 4 `actors` and 1 to 7 `messages` (`from`, `to` as actor positions, `label`, optional `reply`).
- A simulator with `capacities` compares round robin with weights; with `sessions: true`, where to keep the session. Otherwise the reader adds and shuts down servers.
- `deepDive` has 1 to 4 `cards` and an `interview` question. It is optional: it is offered after the section is complete.

A question is `prompt`, 2 to 4 `options`, `answer` (index, starting at 0) and `why`.

Texts fit one screen: up to 220 characters, options up to 80, titles up to 60.
