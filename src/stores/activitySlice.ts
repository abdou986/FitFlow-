import { newId } from '@/lib/diary';
import { buildExercises, elapsedSeconds } from '@/lib/workout';
import type { SessionTemplate, ActiveWorkout, SetLog, WorkoutLog } from '@/types/activity';

export interface ActivityData {
  active: ActiveWorkout | null;
  logs: WorkoutLog[];
  programId: string | null;
  favorites: string[];
}

export const emptyActivity: ActivityData = { active: null, logs: [], programId: null, favorites: [] };

export interface ActivityActions {
  startWorkout(programId: string, session: SessionTemplate): void;
  updateSet(exercise: number, set: number, patch: Partial<SetLog>): void;
  addSet(exercise: number): void;
  goToExercise(index: number): void;
  setRestEnd(endsAt: number | null): void;
  togglePause(): void;
  /** Returns the id of the saved log. */
  finishWorkout(): string | null;
  abandonWorkout(): void;
  setNote(logId: string, note: string): void;
  toggleFavorite(recipeId: string): void;
}

type Set = (partial: Partial<ActivityData> | ((s: ActivityData) => Partial<ActivityData>)) => void;

export function createActivityActions<S extends ActivityData>(
  setState: (fn: (s: S) => Partial<S>) => void, get: () => S,
): ActivityActions {
  const set: Set = (partial) => setState((s) => (typeof partial === 'function' ? partial(s) : partial) as Partial<S>);
  const edit = (fn: (w: ActiveWorkout) => Partial<ActiveWorkout>) =>
    set((s) => (s.active ? { active: { ...s.active, ...fn(s.active) } } : {}));
  return {
    startWorkout: (programId, session) =>
      set((s) => ({
        programId,
        active: {
          id: newId(), programId, name: session.name, startedAt: Date.now(), pausedAt: null, pausedMs: 0,
          current: 0, restEndsAt: null, exercises: buildExercises(session, s.logs),
        },
      })),
    updateSet: (exercise, index, patch) =>
      edit((w) => ({
        exercises: w.exercises.map((e, i) => i !== exercise ? e
          : { ...e, sets: e.sets.map((x, j) => (j === index ? { ...x, ...patch } : x)) }),
      })),
    addSet: (exercise) =>
      edit((w) => ({
        exercises: w.exercises.map((e, i) => i !== exercise ? e
          : { ...e, sets: [...e.sets, { ...(e.sets.at(-1) ?? { weight: null, reps: null }), done: false }] }),
      })),
    goToExercise: (current) => edit(() => ({ current })),
    setRestEnd: (restEndsAt) => edit(() => ({ restEndsAt })),
    togglePause: () =>
      edit((w) => w.pausedAt
        ? { pausedMs: w.pausedMs + Date.now() - w.pausedAt, pausedAt: null }
        : { pausedAt: Date.now(), restEndsAt: null }),
    finishWorkout: () => {
      const w = get().active;
      if (!w) return null;
      const log: WorkoutLog = {
        id: w.id, name: w.name, startedAt: w.startedAt, durationSec: elapsedSeconds(w, Date.now()),
        note: '', exercises: w.exercises,
      };
      set((s) => ({ logs: [...s.logs, log], active: null }));
      return log.id;
    },
    abandonWorkout: () => set({ active: null }),
    setNote: (id, note) => set((s) => ({ logs: s.logs.map((l) => (l.id === id ? { ...l, note } : l)) })),
    toggleFavorite: (id) =>
      set((s) => ({ favorites: s.favorites.includes(id) ? s.favorites.filter((x) => x !== id) : [...s.favorites, id] })),
  };
}
