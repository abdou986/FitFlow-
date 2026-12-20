import { View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Bar, ProgressRing } from '@/components/ui/Progress';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import type { Plan, Total } from '@/lib/nutrition';
import { useTheme } from '@/theme/useTheme';

/** With no plan (minors, no consent, no goal) there is no target and nothing "remaining". */
export function CalorieSummary({ total, plan }: { total: Total; plan: Plan | null }) {
  const { t, num } = useI18n();
  const note = total.partial && total.value !== null ? ` (${t('partial')})` : '';
  if (!plan) {
    return (
      <Card hero>
        <Text variant="display" tone="heroText">{num(total.value)}{total.value === null ? '' : ' kcal'}</Text>
        <Text variant="sub" tone="heroMuted">{t('logged')}{note}</Text>
      </Card>
    );
  }
  const eaten = total.value ?? 0;
  const left = plan.target - eaten;
  const stats = [
    [t('consumed') + note, num(total.value)],
    [t('goalLabel'), num(plan.target)],
    [left < 0 ? t('over') : t('remaining'), num(Math.abs(left))],
  ] as const;
  return (
    <Card hero style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}>
      <ProgressRing ratio={eaten / plan.target} label={`${num(eaten)} / ${num(plan.target)} kcal`}>
        <Text variant="title1" tone="heroText" maxFontSizeMultiplier={1.3}>{num(Math.abs(left))}</Text>
        <Text variant="caption" tone="heroMuted" maxFontSizeMultiplier={1.3}>kcal</Text>
      </ProgressRing>
      <View style={{ flex: 1, minWidth: 120, gap: 8 }}>
        {stats.map(([label, value]) => (
          <View key={label}>
            <Text variant="caption" tone="heroMuted">{label}</Text>
            <Text variant="title3" tone="heroText">{value}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
}

export function MacroBars({ totals, plan }: { totals: Record<'protein' | 'carbs' | 'fat', Total>; plan: Plan | null }) {
  const { t, num } = useI18n();
  const { colors } = useTheme();
  return (
    <Card>
      {(['protein', 'carbs', 'fat'] as const).map((k) => {
        const { value, partial } = totals[k];
        return (
          <View key={k} style={{ gap: 6 }} accessible>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
              <Text variant="sub">{t(k)}</Text>
              <Text variant="sub" tone="muted">
                {num(value)}{value === null ? '' : plan ? ` / ${plan[k]} g` : ' g'}{partial && value !== null ? ` · ${t('partial')}` : ''}
              </Text>
            </View>
            {plan && value !== null && <Bar ratio={value / plan[k]} color={colors[k]} />}
          </View>
        );
      })}
    </Card>
  );
}
