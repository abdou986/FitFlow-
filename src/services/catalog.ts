import { isAdult } from '@/lib/age';
import { EXERCISES, PROGRAMS } from './fixtures/workouts';
import { RECIPES } from './fixtures/recipes';

/** Mock catalogue. Replace with provider-backed services later. */
export const catalog = {
  exercises: EXERCISES,
  recipes: RECIPES,
  /** Physique-oriented (hypertrophy) programmes are not offered to under-18s. */
  programsFor: (birthDate: string | undefined) => PROGRAMS.filter((p) => isAdult(birthDate) || p.focus !== 'hypertrophy'),
  exercise: (id: string) => EXERCISES.find((e) => e.id === id),
  program: (id: string) => PROGRAMS.find((p) => p.id === id),
  session: (id: string) => {
    for (const program of PROGRAMS) {
      const session = program.sessions.find((s) => s.id === id);
      if (session) return { program, session };
    }
    return undefined;
  },
  recipe: (id: string) => RECIPES.find((r) => r.id === id),
};
