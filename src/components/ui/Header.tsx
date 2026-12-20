import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useI18n } from '@/i18n';
import { TOUCH } from '@/theme/tokens';
import { IconButton } from './IconButton';
import { Text } from './Text';

/** Back always returns to where the user came from. */
export const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

export function Header({ title, action, onBack = goBack }: { title: string; action?: ReactNode; onBack?: () => void }) {
  const { t } = useI18n();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <IconButton icon="back" label={t('back')} onPress={onBack} />
      <Text variant="title3" center style={{ flex: 1 }} accessibilityRole="header">{title}</Text>
      <View style={{ minWidth: TOUCH, alignItems: 'flex-end' }}>{action}</View>
    </View>
  );
}
