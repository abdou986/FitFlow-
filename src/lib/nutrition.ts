import type { ActivityLevel, Goal, MealEntry, Nutrients, Profile } from '@/types';
import { ageOn, isAdult } from './age';

export const ACTIVITY_FACTOR: Record<ActivityLevel, number> = {
  sedentary: 1.2, light: 1.375, moderate: 1.55, very: 1.725, athlete: 1.9,
};
/** -15% comes from the prototype; +10% is an assumption to confirm. */
export const GOAL_FACTOR: Record<Exclude<Goal, 'none'>, number> = {
  loss: 0.85, maintain: 1, muscle: 1.1,
};

export interface Plan {
  bmr: number;
  tdee: number;
  target: number;
  protein: number;
  carbs: number;
  fat: number;
}

/**
 * The only place a calorie target is computed. Returns null for minors, unknown age,
 * missing health consent, no goal, or missing measurements.
 * NOTE: a client-side gate only. The future backend must enforce it too.
 */
export function computePlan(profile: Profile | null, healthConsent: boolean, today = new Date()): Plan | null {
  if (!profile || !healthConsent || !isAdult(profile.birthDate, today)) return null;
  const { sex, weightKg, heightCm, activity, goal } = profile;
  if (goal === 'none' || !sex || !weightKg || !heightCm) return null;
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * ageOn(profile.birthDate, today) + (sex === 'male' ? 5 : -161);
  const tdee = bmr * ACTIVITY_FACTOR[activity];
  // Never propose a target under the basal rate.
  const target = Math.round(Math.max(bmr, tdee * GOAL_FACTOR[goal]));
  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    target,
    protein: Math.round((target * 0.3) / 4),
    carbs: Math.round((target * 0.45) / 4),
    fat: Math.round((target * 0.25) / 9),
  };
}

export const KEYS = ['kcal', 'protein', 'carbs', 'fat'] as const;

export function scale(per100g: Nutrients, grams: number): Nutrients {
  const f = (v: number | null) => (v === null ? null : (v * grams) / 100);
  return { kcal: f(per100g.kcal), protein: f(per100g.protein), carbs: f(per100g.carbs), fat: f(per100g.fat) };
}

export interface Total {
  value: number | null; // null when nothing is known
  partial: boolean; // true when at least one entry lacks the value
}

export function totals(entries: readonly MealEntry[]): Record<(typeof KEYS)[number], Total> {
  const sum = (key: (typeof KEYS)[number]): Total => {
    let value = 0;
    let known = 0;
    for (const e of entries) {
      const v = scale(e.per100g, e.grams)[key];
      if (v !== null) { value += v; known++; }
    }
    return {
      value: entries.length === 0 ? 0 : known === 0 ? null : value,
      partial: known < entries.length,
    };
  };
  return { kcal: sum('kcal'), protein: sum('protein'), carbs: sum('carbs'), fat: sum('fat') };
}
