import { describe, expect, it } from 'vitest';
import { priorityFromScore } from './priority';

describe('priorityFromScore', () => {
  it.each([
    [100, 'alta'],
    [70, 'alta'],
    [69, 'media'],
    [40, 'media'],
    [39, 'baja'],
    [0, 'baja'],
  ] as const)('gives %i points the priority %s', (score, priority) => {
    expect(priorityFromScore(score)).toBe(priority);
  });
});
