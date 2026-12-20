import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Banner, EmptyState, Skeleton } from '@/components/ui/Feedback';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { todayKey } from '@/lib/dates';
import { computePlan, totals } from '@/lib/nutrition';
import { useAppStore } from '@/stores/appStore';
import { useTheme } from '@/theme/useTheme';
import { MEALS } from '@/types';
import { DateSwitcher } from './DateSwitcher';
import { MealCard } from './MealCard';
import { CalorieSummary, MacroBars } from './Summary';

export function TodayScreen() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const { hydrated, profile, consents, entries, simulateOffline, syncFailed, flushQueue, loadDemoDay } = useAppStore();
  const [date, setDate] = useState(todayKey);
  const day = entries.filter((e) => e.date === date);
  const sum = totals(day);
  const plan = computePlan(profile, consents.health);
  const name = profile?.displayName ?? '';
  const add = () => router.push({ pathname: '/food/add', params: { date } });

  return (
    <View style={{ flex: 1 }}>
      <Screen tab>
        {simulateOffline && <Banner text={t('offline')} />}
        {syncFailed && (
          <>
            <Banner text={t('syncError')} />
            <Button variant="secondary" label={t('retry')} onPress={() => void flushQueue()} />
          </>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1 }}>
            <Text variant="overline" tone="brandText">{t('hello', { name }).toUpperCase()}</Text>
            <Text variant="title1" accessibilityRole="header">{t('yourDay')}</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel={t('tabProfile')} onPress={() => router.navigate('/profile')}
            style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: colors.brandSoft, alignItems: 'center', justifyContent: 'center' }}>
            <Text variant="bodyStrong" tone="brandText">{name.slice(0, 2).toUpperCase()}</Text>
          </Pressable>
        </View>
        <DateSwitcher date={date} onChange={setDate} />
        {!hydrated ? <Skeleton /> : day.length === 0 ? (
          <>
            <EmptyState icon="chef" title={t('emptyDayTitle')} text={t('emptyDayText')} action={{ label: t('addFood'), onPress: add }} />
            {__DEV__ && date === todayKey() && <Button variant="ghost" label={t('loadDemo')} onPress={loadDemoDay} />}
          </>
        ) : (
          <>
            <CalorieSummary total={sum.kcal} plan={plan} />
            <MacroBars totals={sum} plan={plan} />
            <Text variant="title3" accessibilityRole="header">{t('meals')}</Text>
            {MEALS.map((m) => <MealCard key={m} meal={m} date={date} entries={day.filter((e) => e.meal === m)} />)}
            <View style={{ height: 64 }} />
          </>
        )}
      </Screen>
      <Pressable accessibilityRole="button" accessibilityLabel={t('addFood')} onPress={add}
        style={{ position: 'absolute', right: 20, bottom: 16, width: 58, height: 58, borderRadius: 18, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center', elevation: 6 }}>
        <Icon name="plus" size={28} color={colors.onBrand} />
      </Pressable>
    </View>
  );
}
