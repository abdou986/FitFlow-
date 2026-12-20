export type Language = 'fr' | 'en';
export type ThemeMode = 'system' | 'light' | 'dark';
export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export const MEALS: readonly MealType[] = ['breakfast', 'lunch', 'dinner', 'snack'];

export type Sex = 'female' | 'male';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'very' | 'athlete';
export type Goal = 'none' | 'loss' | 'maintain' | 'muscle';

/** `null` means "not available". It is never the same thing as 0. */
export interface Nutrients {
  kcal: number | null;
  protein: number | null;
  carbs: number | null;
  fat: number | null;
}

export interface Food {
  id: string;
  name: string;
  brand: string | null;
  source: 'demo' | 'manual';
  per100g: Nutrients;
  servingGrams: number | null;
}

export interface MealEntry {
  id: string;
  date: string; // YYYY-MM-DD, device local
  meal: MealType;
  name: string;
  grams: number;
  /** Snapshot taken at logging time, so history does not change if a food does. */
  per100g: Nutrients;
  source: Food['source'];
  /** Snapshot of a logged recipe. When set, 1 serving is stored as 100 units in `grams` and `per100g`. */
  recipe?: { id: string; ingredients: string[] | null };
}

export interface Profile {
  displayName: string;
  birthDate: string; // YYYY-MM-DD
  sex: Sex | null;
  weightKg: number | null;
  heightCm: number | null;
  activity: ActivityLevel;
  goal: Goal;
}

export interface Consents {
  termsAcceptedAt: string | null;
  health: boolean;
  analytics: boolean;
}

export interface Session {
  email: string;
}

export type SyncOp =
  | { opId: string; kind: 'create' | 'update'; entry: MealEntry }
  | { opId: string; kind: 'delete'; entryId: string };
