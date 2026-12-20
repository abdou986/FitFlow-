import { router } from 'expo-router';
import { EmptyState } from '@/components/ui/Feedback';
import { Screen } from '@/components/ui/Screen';
import { useI18n } from '@/i18n';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <Screen>
      <EmptyState icon="search" title={t('notFound')} action={{ label: t('home'), onPress: () => router.replace('/') }} />
    </Screen>
  );
}
