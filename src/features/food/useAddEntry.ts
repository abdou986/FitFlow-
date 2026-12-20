import { router, useLocalSearchParams } from 'expo-router';
import { useI18n } from '@/i18n';
import { todayKey } from '@/lib/dates';
import { useAppStore } from '@/stores/appStore';
import { useToastStore } from '@/stores/toastStore';
import { MEALS, type MealEntry, type MealType } from '@/types';

/** The meal and date travel with the route, so "Add to breakfast" stays breakfast. */
export function useMealParams() {
  const params = useLocalSearchParams<{ meal?: string; date?: string }>();
  const meal: MealType = MEALS.find((m) => m === params.meal) ?? 'lunch';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(params.date ?? '') ? params.date! : todayKey();
  return { meal, date };
}

export function useAddEntry() {
  const { t } = useI18n();
  return (entry: Omit<MealEntry, 'id'>) => {
    useAppStore.getState().addEntry(entry);
    useToastStore.getState().show(t('added'));
    router.dismissTo('/today');
  };
}
