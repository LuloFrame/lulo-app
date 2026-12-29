# Lesson format

Each lesson is one JSON file in `src/content/courses/<course>/`. The lesson shape comes from [teaching-style.md](teaching-style.md). `npm test` rejects invalid files.

## Course

`course.json` holds `id`, `title` and `lessons`: the lesson ids in order.

## Lesson

A lesson starts as a draft, with only `id`, `status: "draft"`, `title` and `summary`. The file name is the `id`.

With `status: "ready"` it also needs:

| Field       | Screen      | Rules                                                |
|-------------|-------------|------------------------------------------------------|
| `problem`   | Problem     | text                                                 |
| `analogy`   | Analogy     | text                                                 |
| `guess`     | Guess       | one question                                         |
| `how`       | How         | exactly 3 cards                                      |
| `simulator` | Try it      | `task`, `trafficRps`, `servers`, `capacityRps`       |
| `tradeoff`  | Trade-off   | text                                                 |
| `questions` | Questions   | exactly 2 questions                                  |
| `bridge`    | Bridge      | text                                                 |
| `diagrams`  | drawings    | optional: `problem` and 3 `how` entries with `trafficRps`, `capacityRps`, `servers` and `down` |
| `deepDive`  | "A fondo"   | optional: 1 to 4 `cards` and an `interview` question |

A question is `prompt`, 2 to 4 `options`, `answer` (index, starting at 0) and `why`.

Texts fit one screen: up to 220 characters, options up to 80, titles up to 60.

## Example

```json
{
  "prompt": "Llegan 300 peticiones y un servidor aguanta 100. ¿Qué haces?",
  "options": ["Reiniciar el servidor", "Repartirlas entre tres"],
  "answer": 1,
  "why": "Reiniciar no suma capacidad; tres servidores sí."
}
```
