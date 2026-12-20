import { describe, expect, it } from 'vitest';
import { filterRecipes } from '../src/lib/recipes';
import { buildExercises, countSets, records, restRemaining, volume } from '../src/lib/workout';
import { RECIPES } from '../src/services/fixtures/recipes';
import { PROGRAMS } from '../src/services/fixtures/workouts';
import type { WorkoutLog } from '../src/types/activity';

const session = PROGRAMS[0]!.sessions[0]!;
const log = (startedAt: number, weight: number): WorkoutLog => ({
  id: String(startedAt), name: 'A', startedAt, durationSec: 60, note: '',
  exercises: [{ exerciseId: 'squat', restSeconds: 120, timed: false, sets: [{ weight, reps: 6, done: true }, { weight, reps: 6, done: false }] }],
});

describe('workout', () => {
  it('counts sets from data and prefills the previous load without increasing it', () => {
    const exercises = buildExercises(session, [log(1, 60)]);
    expect(countSets(exercises)).toEqual({ done: 0, total: 17 });
    expect(exercises[0]!.sets[0]!.weight).toBe(60);
  });
  it('only counts completed sets', () => {
    expect(volume(log(1, 60).exercises)).toBe(360);
  });
  it('flags a record only against earlier sessions', () => {
    const [a, b] = [log(1, 60), log(2, 62.5)];
    expect(records(b, [a, b])).toEqual([{ exerciseId: 'squat', weight: 62.5 }]);
    expect(records(a, [a, b])).toEqual([]);
  });
  it('derives rest from the clock', () => {
    expect(restRemaining(10_000, 4_500)).toBe(6);
    expect(restRemaining(10_000, 99_000)).toBe(0);
  });
});

describe('recipes', () => {
  it('filters by category, ingredient and saved', () => {
    expect(filterRecipes(RECIPES, 'quick', '', [])).toHaveLength(1);
    expect(filterRecipes(RECIPES, 'all', 'quinoa', []).map((r) => r.id)).toEqual(['bowl', 'salmon']);
    expect(filterRecipes(RECIPES, 'saved', '', ['curry']).map((r) => r.id)).toEqual(['curry']);
  });
});
