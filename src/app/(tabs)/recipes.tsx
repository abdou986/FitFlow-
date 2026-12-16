import { useTranslation } from 'react-i18next';

import { SkeletonScreen } from '@/features/skeleton/skeleton-screen';

export default function Recipes() {
  const { t } = useTranslation();
  return (
    <SkeletonScreen
      headerless
      title={t('screens.recipes')}
      links={[
        { label: t('screens.recipe'), href: '/recipes/bowl-arc-en-ciel' },
      ]}
    />
  );
}