# Availability and failover

Plan of the topic. It follows load balancer, so the reader already knows servers, health checks
and shared sessions. Section ids start with `availability-`.

| # | Id | Section | What the reader learns | Exercise |
|---|----|---------|------------------------|----------|
| 1 | problem | The problem | Everything fails. Availability as a percentage: what 99%, 99.9% and 99.99% mean in time down per year | Choose how much availability a business needs |
| 2 | redundancy | Redundancy | Single point of failure, including the balancer itself; active-active and active-passive | Find the piece that takes everything down |
| 3 | failover | Replicas and failover | Primary and replica, promotion, replication lag, two primaries at once | Order the steps of a failover |
| 4 | degradation | Partial failures | Timeouts, retries with backoff, circuit breaker, degrading instead of going down | Decide what to turn off first |
| 5 | regions | Zones and regions | A whole data center down, backups, recovery time (RTO) and recovery point (RPO) | Choose a plan by its cost |
| 6 | challenge | Final case: payday | A zone goes down on the busiest day | Full scenario, with `challenge: true` |

No new simulator: drawings and the existing exercise types.
