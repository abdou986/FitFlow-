import { View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { scale } from '@/lib/nutrition';
import type { Nutrients } from '@/types';

export function NutritionPreview({ per100g, grams }: { per100g: Nutrients; grams: number }) {
  const { t, num } = useI18n();
  const v = scale(per100g, grams);
  return (
    <Card hero>
      <Text variant="caption" tone="heroMuted">{t('thisPortion')}</Text>
      <Text variant="title1" tone="heroText">{num(v.kcal)}{v.kcal === null ? '' : ' kcal'}</Text>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {(['protein', 'carbs', 'fat'] as const).map((k) => (
          <View key={k} style={{ flex: 1 }}>
            <Text variant="caption" tone="heroMuted">{t(k)}</Text>
            <Text variant="bodyStrong" tone="heroText">{num(v[k], 1)}{v[k] === null ? '' : ' g'}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
}
