import { Pressable, View } from 'react-native';
import { IconButton } from '@/components/ui/IconButton';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { addDays, formatDay, todayKey } from '@/lib/dates';
import { radius } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

export function DateSwitcher({ date, onChange }: { date: string; onChange(d: string): void }) {
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const isToday = date === todayKey();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: radius.lg, padding: 2 }}>
      <IconButton icon="back" label={t('prevDay')} onPress={() => onChange(addDays(date, -1))} />
      <Pressable accessibilityRole="button" accessibilityLabel={isToday ? t('today') : t('backToToday')} onPress={() => onChange(todayKey())}
        style={{ flex: 1, minHeight: 48, justifyContent: 'center' }}>
        <Text variant="bodyStrong" center>{isToday ? `${t('today')} · ` : ''}{formatDay(date, lang)}</Text>
      </Pressable>
      <IconButton icon="forward" label={t('nextDay')} disabled={isToday} onPress={() => onChange(addDays(date, 1))} />
    </View>
  );
}
