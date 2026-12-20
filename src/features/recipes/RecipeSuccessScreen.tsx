import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { todayKey } from '@/lib/dates';
import { computePlan, totals } from '@/lib/nutrition';
import { catalog } from '@/services/catalog';
import { useAppStore } from '@/stores/appStore';
import { useTheme } from '@/theme/useTheme';
import { MEALS } from '@/types';
import { CalorieSummary } from '../diary/Summary';

export function RecipeSuccessScreen() {
  const params = useLocalSearchParams<{ id: string; meal: string }>();
  const { t } = useI18n();
  const { colors } = useTheme();
  const { entries, profile, consents } = useAppStore();
  const meal = MEALS.find((m) => m === params.meal) ?? 'lunch';
  // Same calculation as Today, so the figures always agree.
  const sum = totals(entries.filter((e) => e.date === todayKey()));
  return (
    <Screen footer={
      <View style={{ gap: 10 }}>
        <Button label={t('seeToday')} onPress={() => router.dismissTo('/today')} />
        <Button label={t('keepExploring')} variant="secondary" onPress={() => router.dismissTo('/recipes')} />
      </View>
    }>
      <View style={{ alignItems: 'center', gap: 10, paddingTop: 64 }}>
        <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={38} color={colors.onBrand} />
        </View>
        <Text variant="title1" center accessibilityRole="header">{t('logged_title')}</Text>
        <Text tone="muted" center>{t('logged_text', { name: catalog.recipe(params.id)?.title ?? '', meal: t(meal) })}</Text>
      </View>
      <Text variant="title3">{t('newIntake')}</Text>
      <CalorieSummary total={sum.kcal} plan={computePlan(profile, consents.health)} />
    </Screen>
  );
}
