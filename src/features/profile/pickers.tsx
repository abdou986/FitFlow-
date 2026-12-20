import { View } from 'react-native';
import type { IconName } from '@/components/ui/Icon';
import { SelectCard } from '@/components/ui/SelectCard';
import { useI18n } from '@/i18n';
import { ACTIVITY_FACTOR } from '@/lib/nutrition';
import type { ActivityLevel, Goal, Sex } from '@/types';

const GOALS: [Goal, IconName][] = [['none', 'calendar'], ['loss', 'fire'], ['maintain', 'target'], ['muscle', 'dumbbell']];
const LEVELS = Object.keys(ACTIVITY_FACTOR) as ActivityLevel[];

export function GoalPicker({ value, onChange }: { value: Goal; onChange(v: Goal): void }) {
  const { t } = useI18n();
  return (
    <View style={{ gap: 10 }} accessibilityRole="radiogroup">
      {GOALS.map(([g, icon]) => (
        <SelectCard key={g} icon={icon} title={t(`goal_${g}`)} detail={t(`goalD_${g}`)} selected={value === g} onPress={() => onChange(g)} />
      ))}
    </View>
  );
}

export function ActivityPicker({ value, onChange }: { value: ActivityLevel; onChange(v: ActivityLevel): void }) {
  const { t } = useI18n();
  return (
    <View style={{ gap: 10 }} accessibilityRole="radiogroup">
      {LEVELS.map((a) => (
        <SelectCard key={a} title={t(`act_${a}`)} detail={t(`actD_${a}`)} selected={value === a} onPress={() => onChange(a)} />
      ))}
    </View>
  );
}

export function SexPicker({ value, onChange }: { value: Sex | null; onChange(v: Sex): void }) {
  const { t } = useI18n();
  return (
    <View style={{ gap: 10 }} accessibilityRole="radiogroup">
      {(['female', 'male'] as const).map((s) => (
        <SelectCard key={s} title={t(s)} detail={t('sexHint')} selected={value === s} onPress={() => onChange(s)} />
      ))}
    </View>
  );
}
