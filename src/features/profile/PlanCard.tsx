import { View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import type { Plan } from '@/lib/nutrition';

/** The same numbers on onboarding, Today, Profile and Edit profile. */
export function PlanCard({ plan, title }: { plan: Plan; title?: string }) {
  const { t, num } = useI18n();
  const rows = [['bmr', plan.bmr], ['tdee', plan.tdee], ['target', plan.target]] as const;
  return (
    <Card>
      {title ? <Text variant="title3">{title}</Text> : null}
      {rows.map(([key, value]) => (
        <View key={key} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
          <Text variant="sub" tone="muted" style={{ flex: 1 }}>{t(key)}</Text>
          <Text variant="bodyStrong" tone={key === 'target' ? 'brandText' : 'text'}>{num(value)} kcal</Text>
        </View>
      ))}
      <Text variant="caption" tone="muted">
        {t('macros')} : {t('protein')} {plan.protein} g · {t('carbs')} {plan.carbs} g · {t('fat')} {plan.fat} g
      </Text>
    </Card>
  );
}
