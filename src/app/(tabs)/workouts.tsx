import { useTranslation } from 'react-i18next';

import { SkeletonScreen } from '@/features/skeleton/skeleton-screen';

export default function Workouts() {
  const { t } = useTranslation();
  return (
    <SkeletonScreen
      headerless
      title={t('screens.workouts')}
      links={[
        { label: t('screens.program'), href: '/programs/force-fondamentale' },
        { label: t('screens.exercises'), href: '/exercises' },
        { label: t('screens.history'), href: '/history' },
      ]}
    />
  );
}