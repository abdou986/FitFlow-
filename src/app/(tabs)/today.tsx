import { useTranslation } from 'react-i18next';

import { SkeletonScreen } from '@/features/skeleton/skeleton-screen';

export default function Today() {
  const { t } = useTranslation();
  return (
    <SkeletonScreen
      headerless
      title={t('screens.today')}
      links={[
        { label: t('screens.foodSearch'), href: '/food/search?meal=lunch' },
        { label: t('screens.diaryEntry'), href: '/diary/entry-1' },
      ]}
    />
  );
}