import type { Exercise, Program, SessionTemplate } from '@/types/activity';

const ex = (id: string, name: string, muscles: Exercise['muscles'], equipment: Exercise['equipment'],
  instructions: string[] | null = null, tip: string | null = null): Exercise => ({ id, name, muscles, equipment, instructions, tip });

/** Demo catalogue. Instructions exist only where the prototype provided them. */
export const EXERCISES: readonly Exercise[] = [
  ex('squat', 'Squat barre', ['legs', 'glutes'], 'barbell', [
    'Placez la barre sur le haut des trapèzes, pieds légèrement plus larges que les hanches.',
    'Inspirez, gainez le tronc et descendez les hanches vers l’arrière.',
    'Poussez le sol avec les pieds et remontez en expirant.',
  ], 'Gardez les genoux alignés avec les orteils pendant tout le mouvement.'),
  ex('bench', 'Développé couché', ['chest', 'arms'], 'barbell'),
  ex('row', 'Rowing barre', ['back'], 'barbell'),
  ex('lunge', 'Fentes marchées', ['legs', 'glutes'], 'bodyweight'),
  ex('plank', 'Gainage', ['core'], 'bodyweight'),
  ex('deadlift', 'Soulevé de terre', ['back', 'legs', 'glutes'], 'barbell'),
  ex('press', 'Développé militaire', ['shoulders', 'arms'], 'barbell'),
  ex('db-row', 'Rowing haltère', ['back'], 'dumbbell'),
  ex('raise', 'Élévations latérales', ['shoulders'], 'dumbbell'),
  ex('thrust', 'Hip thrust', ['glutes'], 'barbell'),
  ex('front-squat', 'Front squat', ['legs'], 'barbell'),
  ex('pullup', 'Tractions', ['back', 'arms'], 'bodyweight'),
  ex('dips', 'Dips', ['chest', 'arms'], 'bodyweight'),
];

const s = (exerciseId: string, sets: number, reps: number, restSeconds: number, timed?: boolean) =>
  ({ exerciseId, sets, reps, restSeconds, timed });
const day = (id: string, name: string, minutes: number, exercises: SessionTemplate['exercises']) => ({ id, name, minutes, exercises });

export const PROGRAMS: readonly Program[] = [
  {
    id: 'strength', name: 'Force fondamentale', weeks: 8, level: 'intermediate', focus: 'strength',
    description: 'Construisez votre force avec les mouvements essentiels.',
    sessions: [
      day('strength-a', 'Séance A', 42, [s('squat', 4, 6, 120), s('bench', 4, 8, 90), s('row', 3, 10, 90), s('lunge', 3, 12, 60), s('plank', 3, 45, 45, true)]),
      day('strength-b', 'Séance B', 48, [s('deadlift', 4, 5, 150), s('press', 4, 8, 90), s('db-row', 3, 10, 60)]),
      day('strength-c', 'Séance C', 45, [s('front-squat', 4, 6, 120), s('pullup', 4, 6, 90), s('dips', 3, 8, 90)]),
    ],
  },
  {
    id: 'grow', name: 'Sculpt & Grow', weeks: 6, level: 'beginner', focus: 'hypertrophy',
    description: 'Un programme progressif pour construire des bases solides.',
    sessions: [
      day('grow-a', 'Séance A', 40, [s('thrust', 3, 12, 90), s('bench', 3, 10, 90), s('raise', 3, 15, 60)]),
      day('grow-b', 'Séance B', 40, [s('squat', 3, 10, 90), s('db-row', 3, 12, 60), s('plank', 3, 30, 45, true)]),
      day('grow-c', 'Séance C', 40, [s('lunge', 3, 12, 60), s('press', 3, 10, 90), s('dips', 3, 8, 60)]),
    ],
  },
  {
    id: 'cardio', name: 'Cardio essentiel', weeks: 4, level: 'beginner', focus: 'cardio',
    description: 'Des circuits courts au poids du corps.',
    sessions: [day('cardio-a', 'Circuit A', 25, [s('lunge', 3, 16, 45), s('plank', 3, 30, 30, true), s('dips', 3, 8, 45)])],
  },
];
