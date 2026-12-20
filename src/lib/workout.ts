import type { ActiveWorkout, ExerciseLog, SessionTemplate, WorkoutLog } from '@/types/activity';

export const lastLogFor = (logs: readonly WorkoutLog[], exerciseId: string): ExerciseLog | undefined =>
  [...logs].reverse().flatMap((l) => l.exercises).find((e) => e.exerciseId === exerciseId && e.sets.some((s) => s.done));

/** Prefills with what was done last time. Never increases load on its own. */
export function buildExercises(session: SessionTemplate, logs: readonly WorkoutLog[]): ExerciseLog[] {
  return session.exercises.map((e) => {
    const previous = lastLogFor(logs, e.exerciseId);
    return {
      exerciseId: e.exerciseId,
      restSeconds: e.restSeconds,
      timed: !!e.timed,
      sets: Array.from({ length: e.sets }, (_, i) => ({ weight: previous?.sets[i]?.weight ?? null, reps: e.reps, done: false })),
    };
  });
}

export const countSets = (exercises: readonly ExerciseLog[]) => ({
  done: exercises.reduce((n, e) => n + e.sets.filter((s) => s.done).length, 0),
  total: exercises.reduce((n, e) => n + e.sets.length, 0),
});

export const volume = (exercises: readonly ExerciseLog[]) =>
  exercises.filter((e) => !e.timed).flatMap((e) => e.sets)
    .reduce((n, s) => n + (s.done ? (s.weight ?? 0) * (s.reps ?? 0) : 0), 0);

/** Computed from the clock, so it stays right after the phone was locked. */
export const restRemaining = (endsAt: number, now: number) => Math.max(0, Math.ceil((endsAt - now) / 1000));

export const elapsedSeconds = (w: ActiveWorkout, now: number) =>
  Math.max(0, Math.floor(((w.pausedAt ?? now) - w.startedAt - w.pausedMs) / 1000));

export const clock = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

/** Exercises whose heaviest completed load beats every earlier session. */
export function records(log: WorkoutLog, all: readonly WorkoutLog[]) {
  const best = (e: ExerciseLog) => Math.max(0, ...e.sets.filter((s) => s.done).map((s) => s.weight ?? 0));
  return log.exercises.flatMap((e) => {
    const earlier = all.filter((l) => l.startedAt < log.startedAt).flatMap((l) => l.exercises)
      .filter((x) => x.exerciseId === e.exerciseId);
    const before = Math.max(0, ...earlier.map(best));
    return before > 0 && best(e) > before ? [{ exerciseId: e.exerciseId, weight: best(e) }] : [];
  });
}
