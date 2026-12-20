import { router, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { ListRow } from '@/components/ui/ListRow';
import { Dialog } from '@/components/ui/Overlays';
import { Screen } from '@/components/ui/Screen';
import { StatStrip } from '@/components/ui/Stat';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { catalog } from '@/services/catalog';
import { Missing } from '../common/Missing';
import { useStartSession } from './useStartSession';

export function SessionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useI18n();
  const found = catalog.session(id);
  const { start, confirm, replace, cancel } = useStartSession(found?.program.id ?? '', found?.session);
  if (!found) return <Missing />;
  const { session } = found;
  return (
    <Screen footer={<Button icon="dumbbell" label={t('startSession')} onPress={start} />}>
      <Header title={session.name} />
      <StatStrip items={[
        { value: `${session.minutes} ${t('minutes')}`, label: t('estimated') },
        { value: String(session.exercises.length), label: t('exercises') },
        { value: String(session.exercises.reduce((n, e) => n + e.sets, 0)), label: t('setsDone') },
      ]} />
      <Text variant="title3">{t('todayPlan')}</Text>
      <Card>
        {session.exercises.map((e) => (
          <ListRow key={e.exerciseId} icon="dumbbell" title={catalog.exercise(e.exerciseId)?.name ?? ''}
            subtitle={`${e.sets} × ${e.reps}${e.timed ? ' s' : ''} · ${t('restSeconds', { n: e.restSeconds })}`}
            onPress={() => router.push({ pathname: '/exercises/[id]', params: { id: e.exerciseId } })} />
        ))}
      </Card>
      <Dialog visible={confirm} danger title={t('replaceTitle')} confirmLabel={t('startSession')} onConfirm={replace} onCancel={cancel}>
        <Text tone="muted" center>{t('replaceText')}</Text>
      </Dialog>
    </Screen>
  );
}
