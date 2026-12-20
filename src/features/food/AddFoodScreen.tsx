import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ChipGroup } from '@/components/ui/Chip';
import { Banner, EmptyState, Skeleton } from '@/components/ui/Feedback';
import { Header } from '@/components/ui/Header';
import { ListRow } from '@/components/ui/ListRow';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useI18n } from '@/i18n';
import { foodService } from '@/services/foodService';
import { useAppStore } from '@/stores/appStore';
import { MEALS, type Food, type MealType } from '@/types';
import { useMealParams } from './useAddEntry';

type Result = { status: 'loading' } | { status: 'error' } | { status: 'ready'; foods: Food[] };

export function AddFoodScreen() {
  const { t, num } = useI18n();
  const params = useMealParams();
  const [meal, setMeal] = useState<MealType>(params.meal);
  const [tab, setTab] = useState<'results' | 'recent'>('results');
  const [query, setQuery] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result>({ status: 'loading' });
  const offline = useAppStore((s) => s.simulateOffline);
  const entries = useAppStore((s) => s.entries);

  useEffect(() => {
    if (offline) return;
    let stale = false;
    setResult({ status: 'loading' });
    foodService.search(query).then(
      (foods) => !stale && setResult({ status: 'ready', foods }),
      () => !stale && setResult({ status: 'error' }),
    );
    return () => { stale = true; };
  }, [query, attempt, offline]);

  // Recent foods come from the diary, so they also work offline.
  const recent: Food[] = [...new Map(entries.filter((e) => !e.recipe).map((e) => [e.name, e])).values()].reverse().slice(0, 10)
    .map((e) => ({ id: e.id, name: e.name, brand: null, source: e.source, per100g: e.per100g, servingGrams: e.grams }));
  const showRecent = offline || tab === 'recent';
  const foods = showRecent ? recent : result.status === 'ready' ? result.foods : [];

  const open = (f: Food) => router.push({
    pathname: '/food/[id]',
    params: { id: f.id, meal, date: params.date },
  });
  const manual = () => router.push({ pathname: '/food/manual', params: { meal, date: params.date } });

  return (
    <Screen>
      <Header title={t('addFood')} />
      <ChipGroup options={MEALS.map((m) => ({ value: m, label: t(m) }))} value={meal} onChange={setMeal} />
      {offline ? <Banner text={t('offline')} /> : (
        <>
          <TextField label={t('searchPh')} icon="search" value={query} onChangeText={(v) => { setQuery(v); setTab('results'); }} autoCorrect={false} />
          {query ? <Button variant="ghost" label={t('clearSearch')} onPress={() => setQuery('')} /> : null}
          <ChipGroup options={[{ value: 'results', label: t('results') }, { value: 'recent', label: t('recent') }]} value={tab} onChange={setTab} />
        </>
      )}
      <Button variant="secondary" icon="plus" label={t('manual')} onPress={manual} />
      {!showRecent && result.status === 'loading' && <Skeleton heights={[56, 56, 56, 56]} />}
      {!showRecent && result.status === 'error' && (
        <EmptyState icon="wifi" title={t('searchError')} action={{ label: t('retry'), onPress: () => setAttempt(attempt + 1) }} />
      )}
      {(showRecent || result.status === 'ready') && foods.length === 0 && (
        <EmptyState icon="search" title={t(showRecent ? 'noRecent' : 'noResults')} text={showRecent ? undefined : t('noResultsText')} />
      )}
      {foods.length > 0 && (
        <Card>
          <Text variant="caption" tone="muted">{t('per100')}</Text>
          {foods.map((f) => (
            <ListRow key={f.id} title={f.name} icon="chef" onPress={() => open(f)}
              subtitle={`${f.brand ? `${f.brand} · ` : ''}${num(f.per100g.kcal)}${f.per100g.kcal === null ? '' : ' kcal'}`} />
          ))}
        </Card>
      )}
    </Screen>
  );
}
