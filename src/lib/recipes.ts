import type { Recipe } from '@/types/activity';

export type Category = 'all' | 'protein' | 'quick' | 'balanced' | 'vegetarian' | 'saved';

/** Documented category rules. There is deliberately no calorie-based category. */
const RULES: Record<Exclude<Category, 'saved'>, (r: Recipe) => boolean> = {
  all: () => true,
  protein: (r) => (r.perServing.protein ?? 0) >= 40,
  quick: (r) => r.minutes !== null && r.minutes <= 20,
  balanced: (r) => r.tags.includes('balanced'),
  vegetarian: (r) => r.tags.includes('vegetarian'),
};

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function filterRecipes(recipes: readonly Recipe[], category: Category, query: string, saved: readonly string[]) {
  const q = fold(query.trim());
  return recipes.filter((r) =>
    (category === 'saved' ? saved.includes(r.id) : RULES[category](r)) &&
    (!q || fold([r.title, ...(r.ingredients ?? []).map((i) => i.name)].join(' ')).includes(q)));
}
