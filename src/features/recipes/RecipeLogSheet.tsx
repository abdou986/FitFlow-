import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { ChipGroup } from '@/components/ui/Chip';
import { goBack } from '@/components/ui/Header';
import { IconButton } from '@/components/ui/IconButton';
import { Stepper } from '@/components/ui/Stepper';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { todayKey } from '@/lib/dates';
import { catalog } from '@/services/catalog';
import { useAppStore } from '@/stores/appStore';
import { radius, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { MEALS, type MealType } from '@/types';
import { NutritionPreview } from '../food/NutritionPreview';

export function RecipeLogSheet() {
  const params = useLocalSearchParams<{ id: string; servings?: string }>();
  const { t } = useI18n();
  const { colors } = useTheme();
  const inset = useSafeAreaInsets();
  const recipe = catalog.recipe(params.id);
  const [meal, setMeal] = useState<MealType>('lunch');
  const [servings, setServings] = useState(Number(params.servings) || 1);

  const confirm = () => {
    if (!recipe) return;
    useAppStore.getState().addEntry({
      date: todayKey(), meal, name: recipe.title, grams: servings * 100, per100g: recipe.perServing, source: 'demo',
      recipe: { id: recipe.id, ingredients: recipe.ingredients?.map((i) => i.name) ?? null },
    });
    router.replace({ pathname: '/recipes/success', params: { id: recipe.id, meal } });
  };

  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable accessibilityRole="button" accessibilityLabel={t('close')} onPress={goBack}
        style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: colors.backdrop }} />
      <View accessibilityViewIsModal style={{ maxHeight: '92%', width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: colors.bg, borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet }}>
        <ScrollView contentContainerStyle={{ padding: space.xl, paddingBottom: inset.bottom + space.xl, gap: space.md }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Text variant="title2" style={{ flex: 1 }} accessibilityRole="header">{recipe?.title ?? t('notFoundItem')}</Text>
            <IconButton icon="close" label={t('close')} onPress={goBack} />
          </View>
          {recipe && (
            <>
              <Text variant="title3">{t('whichMeal')}</Text>
              <ChipGroup value={meal} onChange={setMeal} options={MEALS.map((m) => ({ value: m, label: t(m) }))} />
              <Stepper label={t('servings')} unit="×" value={servings} min={1} max={12} step={1} onChange={setServings} />
              <NutritionPreview per100g={recipe.perServing} grams={servings * 100} />
              <Button label={t('confirmAdd')} onPress={confirm} />
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
}
