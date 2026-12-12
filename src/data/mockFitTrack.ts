import { UserProfileMetrics } from '@/lib/nutrition';

export interface MealEntry {
  id: string;
  meal: 'Petit-déjeuner' | 'Déjeuner' | 'Collation' | 'Dîner';
  name: string;
  portionLabel: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface WorkoutItem {
  id: string;
  title: string;
  category: 'Force' | 'HIIT' | 'Mobilité';
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  durationMin: number;
  calories: number;
  setsCount: number;
}

export interface RecipeItem {
  id: string;
  title: string;
  prepTimeMin: number;
  caloriesPerServing: number;
  protein: number;
  carbs: number;
  fat: number;
  tag: 'Riche en protéines' | 'Rapide' | 'Équilibré';
}

export const DEFAULT_PROFILE: UserProfileMetrics = {
  name: 'Mehdi',
  sex: 'male',
  age: 22,
  weightKg: 74,
  heightCm: 178,
  activity: 'moderate',
  goal: 'maintain',
};

export const INITIAL_MEALS: MealEntry[] = [
  {
    id: 'm1',
    meal: 'Petit-déjeuner',
    name: 'Flocons d’avoine + skyr',
    portionLabel: '250 g',
    calories: 380,
    protein: 26,
    carbs: 48,
    fat: 9,
  },
  {
    id: 'm2',
    meal: 'Déjeuner',
    name: 'Poulet grillé, riz basmati & brocolis',
    portionLabel: '400 g',
    calories: 560,
    protein: 46,
    carbs: 62,
    fat: 12,
  },
  {
    id: 'm3',
    meal: 'Collation',
    name: 'Yaourt grec nature + amandes',
    portionLabel: '180 g',
    calories: 210,
    protein: 15,
    carbs: 11,
    fat: 11,
  },
];

export const WORKOUT_CATALOG: WorkoutItem[] = [
  {
    id: 'w1',
    title: 'Force Fondamentale — Haut du corps',
    category: 'Force',
    level: 'Intermédiaire',
    durationMin: 40,
    calories: 320,
    setsCount: 16,
  },
  {
    id: 'w2',
    title: 'Cardio HIIT Métabolique',
    category: 'HIIT',
    level: 'Avancé',
    durationMin: 22,
    calories: 310,
    setsCount: 8,
  },
  {
    id: 'w3',
    title: 'Mobilité & Récupération active',
    category: 'Mobilité',
    level: 'Débutant',
    durationMin: 15,
    calories: 95,
    setsCount: 6,
  },
];

export const RECIPE_CATALOG: RecipeItem[] = [
  {
    id: 'r1',
    title: 'Bowl Saumon, Quinoa & Avocat',
    prepTimeMin: 15,
    caloriesPerServing: 520,
    protein: 38,
    carbs: 44,
    fat: 21,
    tag: 'Riche en protéines',
  },
  {
    id: 'r2',
    title: 'Omelette Épinards, Feta & Pain complet',
    prepTimeMin: 10,
    caloriesPerServing: 390,
    protein: 25,
    carbs: 28,
    fat: 19,
    tag: 'Rapide',
  },
  {
    id: 'r3',
    title: 'Wrap Dinde, Houmous & Crudités',
    prepTimeMin: 12,
    caloriesPerServing: 430,
    protein: 31,
    carbs: 42,
    fat: 14,
    tag: 'Équilibré',
  },
];