import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Banner } from '@/components/ui/Feedback';
import { Header } from '@/components/ui/Header';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { catalog } from '@/services/catalog';
import { radius } from '@/theme/tokens';
import { Missing } from '../common/Missing';

export function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useI18n();
  const e = catalog.exercise(id);
  if (!e) return <Missing />;
  return (
    <Screen>
      <Header title={t('exercises')} />
      <View style={{ height: 180, borderRadius: radius.xl, backgroundColor: '#1B2B20', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <Icon name="dumbbell" size={48} color="#92B79E" />
        <Text variant="sub" style={{ color: '#C0D4C6' }}>{t('noMedia')}</Text>
      </View>
      <Text variant="title1" accessibilityRole="header">{e.name}</Text>
      <Text tone="muted">{e.muscles.map((m) => t(`m_${m}`)).join(' · ')} · {t(`e_${e.equipment}`)}</Text>
      <Text variant="title3">{t('instructions')}</Text>
      <Card>
        {e.instructions
          ? e.instructions.map((step, i) => <Text key={step}>{i + 1}. {step}</Text>)
          : <Text tone="muted">{t('notAvailable')}</Text>}
      </Card>
      {e.tip && <Card><Text variant="title3">{t('coachTip')}</Text><Text>{e.tip}</Text></Card>}
      <Banner icon="target" text={t('safety')} />
    </Screen>
  );
}
