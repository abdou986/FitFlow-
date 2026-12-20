import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import type { Recipe } from '@/types/activity';
import { FavoriteButton } from './FavoriteButton';
import { RecipeImage } from './RecipeImage';

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { t, num } = useI18n();
  const { kcal, protein, carbs, fat } = recipe.perServing;
  return (
    <Card>
      <Pressable accessibilityRole="button" accessibilityLabel={recipe.title} style={{ gap: 8 }}
        onPress={() => router.push({ pathname: '/recipes/[id]', params: { id: recipe.id } })}>
        <RecipeImage uri={recipe.imageUrl} title={recipe.title} height={160} />
        <Text variant="title3">{recipe.title}</Text>
        <Text variant="sub" tone="muted">
          {recipe.minutes === null ? t('notAvailable') : `${recipe.minutes} ${t('minutes')}`} · {num(kcal)} kcal
        </Text>
        <Text variant="caption" tone="muted">{t('protein')} {num(protein)} g · {t('carbs')} {num(carbs)} g · {t('fat')} {num(fat)} g</Text>
      </Pressable>
      <View style={{ position: 'absolute', top: 24, right: 24 }}><FavoriteButton id={recipe.id} /></View>
    </Card>
  );
}
