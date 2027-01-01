import course from './courses/fundamentals/course.json';
import availabilityChallenge from './courses/fundamentals/availability-challenge.json';
import degradation from './courses/fundamentals/availability-degradation.json';
import failover from './courses/fundamentals/availability-failover.json';
import availabilityProblem from './courses/fundamentals/availability-problem.json';
import redundancy from './courses/fundamentals/availability-redundancy.json';
import regions from './courses/fundamentals/availability-regions.json';
import challenge from './courses/fundamentals/load-balancer-challenge.json';
import diagrams from './courses/fundamentals/load-balancer-diagrams.json';
import failures from './courses/fundamentals/load-balancer-failures.json';
import problem from './courses/fundamentals/load-balancer-problem.json';
import routing from './courses/fundamentals/load-balancer-routing.json';
import sessions from './courses/fundamentals/load-balancer-sessions.json';
import type { Section, Topic } from './types';

export const topics: Topic[] = course.topics;

// The cast is safe because validate.test.ts checks every file.
export const sections = [problem, routing, failures, sessions, diagrams, challenge, availabilityProblem, redundancy, failover, degradation, regions, availabilityChallenge] as Section[];
