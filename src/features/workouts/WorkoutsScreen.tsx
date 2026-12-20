import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { ChipGroup } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/Feedback';
import { Icon } from '@/components/ui/Icon';
import { ListRow } from '@/components/ui/ListRow';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { catalog } from '@/services/catalog';
import { useAppStore } from '@/stores/appStore';
import type { Focus, Level } from '@/types/activity';
import { ProgramCard } from './ProgramCard';

export function WorkoutsScreen() {
  const { t } = useI18n();
  const { profile, logs, active, programId } = useAppStore();
  const [level, setLevel] = useState<Level | 'all'>('all');
  const [focus, setFocus] = useState<Focus | 'all'>('all');
  const programs = catalog.programsFor(profile?.birthDate);
  const shown = programs.filter((p) => (level === 'all' || p.level === level) && (focus === 'all' || p.focus === focus));
  const current = programs.find((p) => p.id === programId);
  const focuses = (['all', 'strength', 'hypertrophy', 'cardio'] as const)
    .filter((f) => f === 'all' || programs.some((p) => p.focus === f));

  return (
    <Screen tab>
      <Text variant="overline" tone="brandText">{t('workoutsKicker')}</Text>
      <Text variant="title1" accessibilityRole="header">{t('workoutsTitle')}</Text>
      {active && (
        <Pressable accessibilityRole="button" onPress={() => router.push('/workout/active')}>
          <Card hero style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ flex: 1 }}>
              <Text variant="title3" tone="heroText">{t('resume')}</Text>
              <Text variant="sub" tone="heroMuted">{active.name}</Text>
            </View>
            <Icon name="forward" color="#FFFFFF" />
          </Card>
        </Pressable>
      )}
      <Card>
        <ListRow icon="calendar" title={t('history')} subtitle={t('sessionsCount', { n: logs.length })} onPress={() => router.push('/history')} />
        <ListRow icon="dumbbell" title={t('exercises')} subtitle={t('movements', { n: catalog.exercises.length })} onPress={() => router.push('/exercises')} />
        {current && (
          <ListRow icon="target" title={current.name} subtitle={t('currentProgram')}
            onPress={() => router.push({ pathname: '/program/[id]', params: { id: current.id } })} />
        )}
      </Card>
      <Text variant="title3" accessibilityRole="header">{t('programs')}</Text>
      <ChipGroup value={level} onChange={setLevel}
        options={(['all', 'beginner', 'intermediate', 'advanced'] as const).map((v) => ({ value: v, label: t(`level_${v}`) }))} />
      <ChipGroup value={focus} onChange={setFocus} options={focuses.map((v) => ({ value: v, label: t(`focus_${v}`) }))} />
      {shown.length === 0 && <EmptyState icon="dumbbell" title={t('noPrograms')} />}
      {shown.map((p) => <ProgramCard key={p.id} program={p} />)}
      <Text variant="caption" tone="muted">{t('generalInfo')} {t('demoContent')}.</Text>
    </Screen>
  );
}
