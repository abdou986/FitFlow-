import { EmptyState } from '@/components/ui/Feedback';
import { Header } from '@/components/ui/Header';
import { Screen } from '@/components/ui/Screen';
import { useI18n } from '@/i18n';

export function Missing() {
  const { t } = useI18n();
  return (
    <Screen>
      <Header title="" />
      <EmptyState icon="search" title={t('notFoundItem')} />
    </Screen>
  );
}
