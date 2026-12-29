# Topic: load balancer

A topic is split into short sections of 3 to 4 minutes, one idea each, followed by a topic challenge. This is the first topic with sections and the model for the rest.

## Sections

| # | Section (in the app)  | One idea                          | Screens show                        | Exercise                                  |
|---|-----------------------|-----------------------------------|-------------------------------------|-------------------------------------------|
| 1 | El problema           | One server is not enough          | Overload, then more servers         | Add servers                               |
| 2 | Cómo reparte          | Round robin, least connections, weights; real tools (Nginx, cloud balancers) | One drawing per algorithm | Change the algorithm and compare |
| 3 | Cuando algo falla     | Health checks and spare capacity  | A server falls under a traffic peak | Shut down servers                         |
| 4 | Sesiones y costo      | Keep sessions off the server; when you do not need a balancer | A user loses the session | Pick where the session lives |
| 5 | Cómo se dibuja        | The same system in C4 and in a sequence diagram | C4 containers, deployment, sequence | Read the diagram and find what is missing |

Challenge: a sales peak case that uses all five.

Each section has 6 or 7 screens and 2 questions.

## Deep dive ("A fondo")

Layer 4 versus layer 7, balancer redundancy (active-passive), sticky sessions, where HTTPS ends.

The fallen balancer belongs to the next topic, availability.

## Accuracy

- A server can fail unnoticed only if the others have spare capacity. The current bridge text omits this and must be fixed.
- Algorithm and tool behavior is checked against official documentation before publishing.

## Order of work

1. Support sections in the content format and the app.
2. Write sections 1 to 4, one pull request each, reviewed by a person.
3. Add the sequence and C4 drawings, then section 5.
4. Building a diagram by hand comes later.
