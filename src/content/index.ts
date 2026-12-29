import highAvailability from './courses/fundamentals/high-availability.json';
import loadBalancer from './courses/fundamentals/load-balancer.json';
import type { Lesson } from './types';

// The cast is safe because validate.test.ts checks every file.
export const lessons = [loadBalancer, highAvailability] as Lesson[];
