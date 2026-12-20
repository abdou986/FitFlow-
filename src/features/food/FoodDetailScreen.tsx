import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ChipGroup } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/Feedback';
import { Header } from '@/components/ui/Header';
import { Screen } from '@/components/ui/Screen';
import { Stepper } from '@/components/ui/Stepper';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { scale } from '@/lib/nutrition';
import { foodService } from '@/services/foodService';
import { useAppStore } from '@/stores/appStore';
import type { Food } from '@/types';
import { NutritionPreview } from './NutritionPreview';
import { useAddEntry, useMealParams } from './useAddEntry';

/** A food from the catalogue, or a snapshot of a previously logged one. */
function useFood(id: string): Food | null {
  const entry = useAppStore((s) => s.entries.find((e) => e.id === id));
  return foodService.getById(id) ?? (entry
    ? { id, name: entry.name, brand: null, source: entry.source, per100g: entry.per100g, servingGrams: entry.grams }
    : null);
}

export function FoodDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, num } = useI18n();
  const { meal, date } = useMealParams();
  const food = useFood(id);
  const add = useAddEntry();
  const [grams, setGrams] = useState(food?.servingGrams ?? 100);

  if (!food) {
    return (
      <Screen>
        <Header title={t('addFood')} />
        <EmptyState icon="search" title={t('foodMissing')} />
      </Screen>
    );
  }
  const kcal = scale(food.per100g, grams).kcal;
  const serving = food.servingGrams;
  return (
    <Screen footer={
      <Button label={`${t('addTo', { meal: t(meal) })}${kcal === null ? '' : ` · ${num(kcal)} kcal`}`}
        onPress={() => add({ date, meal, name: food.name, grams, per100g: food.per100g, source: food.source })} />
    }>
      <Header title={t('addFood')} />
      <Text variant="title2" accessibilityRole="header">{food.name}</Text>
      {food.brand ? <Text tone="muted">{food.brand}</Text> : null}
      {serving !== null && (
        <ChipGroup value={grams === serving ? 'serving' : grams === 100 ? 'hundred' : ''}
          options={[{ value: 'serving', label: t('serving', { g: serving }) }, { value: 'hundred', label: '100 g' }]}
          onChange={(v) => setGrams(v === 'serving' ? serving : 100)} />
      )}
      <Stepper label={t('portion')} unit="g" value={grams} min={1} max={5000} step={10} onChange={setGrams} />
      <NutritionPreview per100g={food.per100g} grams={grams} />
    </Screen>
  );
}
