import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { radius } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import type { Focus, Program } from '@/types/activity';

export const ART: Record<Focus, string> = { strength: '#1F4E31', hypertrophy: '#253F76', cardio: '#7A3B12' };

export function ProgramCard({ program }: { program: Program }) {
  const { t } = useI18n();
  const { colors } = useTheme();
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={program.name}
      onPress={() => router.push({ pathname: '/program/[id]', params: { id: program.id } })}
      style={({ pressed }) => ({ backgroundColor: colors.surface, borderRadius: radius.xl, overflow: 'hidden', opacity: pressed ? 0.85 : 1 })}>
      <View style={{ height: 110, backgroundColor: ART[program.focus], alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={program.focus === 'cardio' ? 'fire' : 'dumbbell'} size={48} color="#BDF6CE" />
      </View>
      <View style={{ padding: 14, gap: 4 }}>
        <Text variant="caption" tone="muted">{t(`level_${program.level}`)} · {t(`focus_${program.focus}`)} · {t('weeks', { n: program.weeks })}</Text>
        <Text variant="title3">{program.name}</Text>
        <Text variant="sub" tone="muted">{program.description}</Text>
        <Text variant="sub" tone="brandText">{program.sessions.length} {t('perWeek')}</Text>
      </View>
    </Pressable>
  );
}
