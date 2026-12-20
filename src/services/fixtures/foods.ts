import type { Food } from '@/types';

/** Illustrative demo values only, not a nutrition reference. */
const food = (
  id: string, name: string, brand: string | null, servingGrams: number | null,
  kcal: number | null, protein: number | null, carbs: number | null, fat: number | null,
): Food => ({ id, name, brand, servingGrams, source: 'demo', per100g: { kcal, protein, carbs, fat } });

export const DEMO_FOODS: readonly Food[] = [
  food('yogurt', 'Yaourt grec nature', 'Fage · 0 %', 150, 59, 10, 3.6, 0.4),
  food('chicken', 'Blanc de poulet grillé', null, 180, 165, 31, 0, 3.6),
  food('rice', 'Riz basmati cuit', 'Taureau Ailé', 220, 130, 2.7, 28, 0.3),
  food('banana', 'Banane', null, 120, 89, 1.1, 23, 0.3),
  food('oats', 'Flocons d’avoine', 'Quaker', 80, 380, 13, 60, 7),
  // Deliberately incomplete, to exercise the "Not available" state.
  food('apple-almonds', 'Pomme & amandes', null, 150, 127, null, null, null),
];
