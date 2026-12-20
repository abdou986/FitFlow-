export type Level = 'beginner' | 'intermediate' | 'advanced';
export type Focus = 'strength' | 'hypertrophy' | 'cardio';
export type Muscle = 'legs' | 'back' | 'chest' | 'shoulders' | 'glutes' | 'core' | 'arms';
export type Equipment = 'barbell' | 'dumbbell' | 'bodyweight';

export interface Exercise {
  id: string;
  name: string;
  muscles: Muscle[];
  equipment: Equipment;
  instructions: string[] | null;
  tip: string | null;
}

export interface SessionExercise {
  exerciseId: string;
  sets: number;
  reps: number; // seconds when `timed`
  restSeconds: number;
  timed?: boolean;
}

export interface SessionTemplate {
  id: string;
  name: string;
  minutes: number;
  exercises: SessionExercise[];
}

export interface Program {
  id: string;
  name: string;
  description: string;
  weeks: number;
  level: Level;
  focus: Focus;
  sessions: SessionTemplate[];
}

export interface SetLog { weight: number | null; reps: number | null; done: boolean }
export interface ExerciseLog { exerciseId: string; restSeconds: number; timed: boolean; sets: SetLog[] }

export interface ActiveWorkout {
  id: string;
  programId: string;
  name: string;
  startedAt: number;
  pausedAt: number | null;
  pausedMs: number;
  current: number;
  restEndsAt: number | null;
  exercises: ExerciseLog[];
}

export interface WorkoutLog {
  id: string;
  name: string;
  startedAt: number;
  durationSec: number;
  note: string;
  exercises: ExerciseLog[];
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  minutes: number | null;
  tags: ('balanced' | 'vegetarian')[];
  perServing: import('.').Nutrients;
  ingredients: { quantity: number | null; unit: string; name: string }[] | null;
  steps: string[] | null;
}
