import { useState } from 'react';
import { ChipGroup } from '@/components/ui/Chip';
import { Banner, EmptyState } from '@/components/ui/Feedback';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useI18n } from '@/i18n';
import { filterRecipes, type Category } from '@/lib/recipes';
import { catalog } from '@/services/catalog';
import { useAppStore } from '@/stores/appStore';
import { RecipeCard } from './RecipeCard';

const CATEGORIES: Category[] = ['all', 'protein', 'quick', 'balanced', 'vegetarian', 'saved'];

export function RecipesScreen() {
  const { t } = useI18n();
  const { favorites, simulateOffline } = useAppStore();
  const [category, setCategory] = useState<Category>('all');
  const [query, setQuery] = useState('');
  const shown = filterRecipes(catalog.recipes, category, query, favorites);
  return (
    <Screen tab>
      {simulateOffline && <Banner text={t('staleRecipes')} />}
      <Text variant="overline" tone="brandText">{t('recipesKicker')}</Text>
      <Text variant="title1" accessibilityRole="header">{t('recipesTitle')}</Text>
      <TextField label={t('searchRecipe')} icon="search" value={query} onChangeText={setQuery} />
      <ChipGroup value={category} onChange={setCategory} options={CATEGORIES.map((c) => ({ value: c, label: t(`cat_${c}`) }))} />
      {shown.length === 0 ? <EmptyState icon="chef" title={t('noRecipes')} /> : shown.map((r) => <RecipeCard key={r.id} recipe={r} />)}
      <Text variant="caption" tone="muted">{t('source')}</Text>
    </Screen>
  );
}
