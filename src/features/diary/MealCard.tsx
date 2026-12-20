import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Icon, type IconName } from '@/components/ui/Icon';
import { IconButton } from '@/components/ui/IconButton';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { isPending } from '@/lib/diary';
import { scale, totals } from '@/lib/nutrition';
import { useAppStore } from '@/stores/appStore';
import { radius } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import type { MealEntry, MealType } from '@/types';

export const MEAL_ICON: Record<MealType, IconName> = { breakfast: 'fire', lunch: 'chef', dinner: 'moon', snack: 'apple' };

export function MealCard({ meal, date, entries }: { meal: MealType; date: string; entries: MealEntry[] }) {
  const { t, num } = useI18n();
  const { colors } = useTheme();
  const queue = useAppStore((s) => s.queue);
  const kcal = totals(entries).kcal;
  return (
    <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, overflow: 'hidden' }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 }}>
        <View style={{ width: 40, height: 40, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: colors[`${meal}Bg`] }}>
          <Icon name={MEAL_ICON[meal]} size={20} color={colors[meal]} />
        </View>
        <View style={{ flex: 1 }}>
          <Text variant="bodyStrong">{t(meal)}</Text>
          <Text variant="caption" tone="muted">{num(kcal.value)}{kcal.value === null ? '' : ' kcal'}{kcal.partial ? ` · ${t('partial')}` : ''}</Text>
        </View>
        <IconButton icon="plus" label={t('addTo', { meal: t(meal) })} onPress={() => router.push({ pathname: '/food/add', params: { meal, date } })} />
      </View>
      {entries.length === 0 && (
        <Text variant="sub" tone="muted" center style={{ padding: 12, borderTopWidth: 1, borderColor: colors.border }}>{t('emptyMeal')}</Text>
      )}
      {entries.map((e) => {
        const value = scale(e.per100g, e.grams).kcal;
        return (
          <Pressable key={e.id} accessibilityRole="button" accessibilityHint={t('edit')}
            onPress={() => router.push({ pathname: '/entry/[id]', params: { id: e.id } })}
            style={({ pressed }) => ({ flexDirection: 'row', gap: 8, alignItems: 'center', minHeight: 56, paddingHorizontal: 12, borderTopWidth: 1, borderColor: colors.border, opacity: pressed ? 0.7 : 1 })}>
            <View style={{ flex: 1 }}>
              <Text variant="sub">{e.name}</Text>
              <Text variant="caption" tone="muted">{e.recipe ? t('servingsCount', { n: num(e.grams / 100, 1) }) : `${num(e.grams)} g`}{isPending(queue, e) ? ` · ⏳ ${t('pending')}` : ''}</Text>
            </View>
            <Text variant="sub">{num(value)}{value === null ? '' : ' kcal'}</Text>
            <Icon name="forward" size={16} color={colors.muted} />
          </Pressable>
        );
      })}
    </View>
  );
}
