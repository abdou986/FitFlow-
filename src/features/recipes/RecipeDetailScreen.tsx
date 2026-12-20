import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { Screen } from '@/components/ui/Screen';
import { SelectCard } from '@/components/ui/SelectCard';
import { StatStrip } from '@/components/ui/Stat';
import { Stepper } from '@/components/ui/Stepper';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { catalog } from '@/services/catalog';
import { Missing } from '../common/Missing';
import { FavoriteButton } from './FavoriteButton';
import { RecipeImage } from './RecipeImage';

export function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, num } = useI18n();
  const recipe = catalog.recipe(id);
  const [servings, setServings] = useState(1);
  const [checked, setChecked] = useState<string[]>([]);
  if (!recipe) return <Missing />;
  const v = (n: number | null) => (n === null ? t('notAvailable') : num(n * servings));
  return (
    <Screen footer={
      <Button icon="plus" label={t('addToDiary')} onPress={() => router.push({ pathname: '/recipes/log/[id]', params: { id: recipe.id, servings } })} />
    }>
      <Header title="" action={<FavoriteButton id={recipe.id} />} />
      <RecipeImage uri={recipe.imageUrl} title={recipe.title} height={240} />
      <Text variant="title1" accessibilityRole="header">{recipe.title}</Text>
      {recipe.description ? <Text tone="muted">{recipe.description}</Text> : null}
      <Text variant="sub" tone="muted">{recipe.minutes === null ? t('notAvailable') : `${recipe.minutes} ${t('minutes')}`}</Text>
      <Text variant="title3">{t('nutritionPerServing')} · {t('servingsCount', { n: servings })}</Text>
      <StatStrip hero items={[
        { value: v(recipe.perServing.kcal), label: 'kcal' },
        { value: `${v(recipe.perServing.protein)} g`, label: t('protein') },
        { value: `${v(recipe.perServing.carbs)} g`, label: t('carbs') },
        { value: `${v(recipe.perServing.fat)} g`, label: t('fat') },
      ]} />
      <Stepper label={t('servings')} unit="×" value={servings} min={1} max={12} step={1} onChange={setServings} />
      <Text variant="title3">{t('ingredients')}</Text>
      {recipe.ingredients ? (
        <View style={{ gap: 8 }}>
          {recipe.ingredients.map((i) => (
            <SelectCard key={i.name} checkbox selected={checked.includes(i.name)}
              title={[i.quantity === null ? null : num(i.quantity * servings, 1), i.unit, i.name].filter(Boolean).join(' ')}
              onPress={() => setChecked((c) => (c.includes(i.name) ? c.filter((x) => x !== i.name) : [...c, i.name]))} />
          ))}
        </View>
      ) : <Card><Text tone="muted">{t('notAvailable')}</Text></Card>}
      <Text variant="title3">{t('preparation')}</Text>
      <Card>
        {recipe.steps ? recipe.steps.map((s, i) => <Text key={s}>{i + 1}. {s}</Text>) : <Text tone="muted">{t('notAvailable')}</Text>}
      </Card>
      <Text variant="caption" tone="muted">{t('allergens')} {t('source')}.</Text>
    </Screen>
  );
}
