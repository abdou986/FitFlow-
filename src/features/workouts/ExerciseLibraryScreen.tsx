import { router } from 'expo-router';
import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { ChipGroup } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/Feedback';
import { Header } from '@/components/ui/Header';
import { ListRow } from '@/components/ui/ListRow';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useI18n } from '@/i18n';
import { catalog } from '@/services/catalog';
import type { Equipment, Muscle } from '@/types/activity';

const MUSCLES = ['all', 'legs', 'back', 'chest', 'shoulders', 'glutes', 'core', 'arms'] as const;
const EQUIPMENT = ['all', 'barbell', 'dumbbell', 'bodyweight'] as const;

export function ExerciseLibraryScreen() {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [muscle, setMuscle] = useState<Muscle | 'all'>('all');
  const [gear, setGear] = useState<Equipment | 'all'>('all');
  const shown = catalog.exercises.filter((e) =>
    (muscle === 'all' || e.muscles.includes(muscle)) && (gear === 'all' || e.equipment === gear) &&
    e.name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <Screen>
      <Header title={t('library')} />
      <TextField label={t('searchExercise')} icon="search" value={query} onChangeText={setQuery} />
      <Text variant="sub">{t('muscle')}</Text>
      <ChipGroup value={muscle} onChange={setMuscle} options={MUSCLES.map((m) => ({ value: m, label: m === 'all' ? t('all') : t(`m_${m}`) }))} />
      <Text variant="sub">{t('equipment')}</Text>
      <ChipGroup value={gear} onChange={setGear} options={EQUIPMENT.map((g) => ({ value: g, label: g === 'all' ? t('all') : t(`e_${g}`) }))} />
      {shown.length === 0 ? <EmptyState icon="search" title={t('noResults')} /> : (
        <Card>
          {shown.map((e) => (
            <ListRow key={e.id} icon="dumbbell" title={e.name} subtitle={e.muscles.map((m) => t(`m_${m}`)).join(' · ')}
              onPress={() => router.push({ pathname: '/exercises/[id]', params: { id: e.id } })} />
          ))}
        </Card>
      )}
    </Screen>
  );
}
