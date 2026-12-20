import type { Recipe } from '@/types/activity';

/** Images are the Unsplash links used by the Figma Make; check their licence before release. */
const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

export const RECIPES: readonly Recipe[] = [
  {
    id: 'bowl', title: 'Bowl protéiné arc-en-ciel', imageUrl: img('photo-1512621776951-a57141f2eefd'), minutes: 20, tags: ['balanced'],
    description: 'Un concentré de couleurs, de textures et de nutriments.',
    perServing: { kcal: 485, protein: 42, carbs: 55, fat: 14 },
    ingredients: [
      { quantity: 150, unit: 'g', name: 'de poulet grillé' }, { quantity: 120, unit: 'g', name: 'de quinoa cuit' },
      { quantity: 0.5, unit: '', name: 'avocat' }, { quantity: null, unit: '', name: 'Tomates cerises' },
      { quantity: null, unit: '', name: 'Chou rouge émincé' }, { quantity: null, unit: '', name: 'Sauce yaourt citronnée' },
    ],
    steps: [
      'Cuisez le quinoa puis laissez-le tiédir quelques minutes.',
      'Grillez le poulet avec les épices jusqu’à ce qu’il soit doré.',
      'Disposez tous les ingrédients dans un grand bol et ajoutez la sauce.',
    ],
  },
  {
    id: 'curry', title: 'Curry vert au poulet', imageUrl: img('photo-1547592180-85f173990554'), minutes: 25, tags: [],
    description: '', perServing: { kcal: 510, protein: 42, carbs: 55, fat: 14 }, ingredients: null, steps: null,
  },
  {
    id: 'salmon', title: 'Saumon, quinoa & avocat', imageUrl: img('photo-1555243896-c709bfa0b564'), minutes: 30, tags: ['balanced'],
    description: '', perServing: { kcal: 560, protein: 38, carbs: 48, fat: 18 }, ingredients: null, steps: null,
  },
];
