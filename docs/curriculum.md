# Curriculum

System design topics, ordered so each one solves a problem left by the previous one. Lessons are written in Spanish, in our own words and diagrams.

## Course 1: Fundamentals

| #  | Topic                              | Simulator exercise                  |
|----|------------------------------------|-------------------------------------|
| 1  | Client, server and DNS             | Follow one request                  |
| 2  | Latency and throughput             | Raise traffic and watch the queue   |
| 3  | Vertical and horizontal scaling    | Bigger server versus more servers   |
| 4  | Load balancer                      | Spread load across three servers    |
| 5  | Availability and failover          | Shut down the balancer              |
| 6  | Databases: SQL and NoSQL           | The database becomes the bottleneck |
| 7  | Caching                            | Turn on a cache, latency drops      |
| 8  | Replication                        | The primary goes down               |
| 9  | CDN                                | Users far from the server           |
| 10 | Queues                             | A sudden traffic spike              |

## Later courses

| Course                      | Topics                                                                     |
|-----------------------------|----------------------------------------------------------------------------|
| 2. Data at scale            | Sharding, consistent hashing, indexes, CAP and consistency                 |
| 3. Reliable systems         | Retries, idempotency, rate limiting, circuit breaker, observability        |
| 4. Services and protocols   | REST, gRPC, WebSockets, API gateway, microservices, security               |
| 5. Complete designs         | URL shortener, chat, feed, payments                                        |

The first complete lesson is number 4, load balancer: it needs the simulator parts that lessons 2, 3 and 5 reuse.

Topic list based on [System Design Primer](https://github.com/donnemartin/system-design-primer); the order is our own.
