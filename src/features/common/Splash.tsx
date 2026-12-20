import { View } from 'react-native';
import { useI18n } from '@/i18n';
import { Logo } from './Logo';
import { Text } from '@/components/ui/Text';

export function Splash() {
  const { t } = useI18n();
  return (
    <View style={{ flex: 1, backgroundColor: '#102A19', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <Logo light />
      <Text style={{ color: '#A9C9B3' }}>{t('tagline')}</Text>
    </View>
  );
}
