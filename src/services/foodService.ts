import type { Food } from '@/types';
import { DEMO_FOODS } from './fixtures/foods';

export interface FoodService {
  search(query: string): Promise<Food[]>;
  getById(id: string): Food | null;
}

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Mock. Replace with an implementation that calls your backend. */
export const foodService: FoodService = {
  async search(query) {
    await new Promise((r) => setTimeout(r, 350));
    // Type "erreur" to preview the error state.
    if (fold(query) === 'erreur') throw new Error('mock-network');
    const q = fold(query.trim());
    return DEMO_FOODS.filter((f) => !q || fold(`${f.name} ${f.brand ?? ''}`).includes(q));
  },
  getById: (id) => DEMO_FOODS.find((f) => f.id === id) ?? null,
};
