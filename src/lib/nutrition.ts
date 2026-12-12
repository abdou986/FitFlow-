export type Sex = 'male' | 'female';
export type Goal = 'lose' | 'maintain' | 'gain';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'athlete';

export interface UserProfileMetrics {
  name: string;
  sex: Sex;
  age: number;
  weightKg: number;
  heightCm: number;
  activity: ActivityLevel;
  goal: Goal;
}

export interface DailyTargets {
  bmr: number;
  tdee: number;
  calories: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
}

const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  athlete: 1.9,
};

const GOAL_MULTIPLIERS: Record<Goal, number> = {
  lose: 0.85,
  maintain: 1.0,
  gain: 1.12,
};

export function calculateDailyTargets(profile: UserProfileMetrics): DailyTargets {
  const sexOffset = profile.sex === 'male' ? 5 : -161;
  const rawBmr =
    10 * profile.weightKg + 6.25 * profile.heightCm - 5 * profile.age + sexOffset;
  const bmr = Math.round(rawBmr);
  const tdee = Math.round(bmr * ACTIVITY_FACTORS[profile.activity]);
  const calories = Math.max(1200, Math.round(tdee * GOAL_MULTIPLIERS[profile.goal]));

  const proteinGrams = Math.round((calories * 0.3) / 4);
  const carbsGrams = Math.round((calories * 0.4) / 4);
  const fatGrams = Math.round((calories * 0.3) / 9);

  return {
    bmr,
    tdee,
    calories,
    proteinGrams,
    carbsGrams,
    fatGrams,
  };
}