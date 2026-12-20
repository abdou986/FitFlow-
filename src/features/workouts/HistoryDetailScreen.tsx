import { useLocalSearchParams } from 'expo-router';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { clock, volume } from '@/lib/workout';
import { catalog } from '@/services/catalog';
import { useAppStore } from '@/stores/appStore';
import { Missing } from '../common/Missing';

export function HistoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, num, lang } = useI18n();
  const log = useAppStore((s) => s.logs.find((l) => l.id === id));
  if (!log) return <Missing />;
  return (
    <Screen>
      <Header title={t('sessionDetail')} />
      <Card>
        <Text variant="caption" tone="brandText">{new Date(log.startedAt).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB', { dateStyle: 'full', timeStyle: 'short' })}</Text>
        <Text variant="title2" accessibilityRole="header">{log.name}</Text>
        <Text variant="sub" tone="muted">{clock(log.durationSec)} · {num(volume(log.exercises))} kg</Text>
        {log.note ? <Text>{log.note}</Text> : null}
      </Card>
      {log.exercises.map((e) => (
        <Card key={e.exerciseId}>
          <Text variant="title3">{catalog.exercise(e.exerciseId)?.name}</Text>
          {e.sets.map((s, i) => (
            <Text key={i} variant="sub" tone={s.done ? 'text' : 'muted'}>
              {s.done ? '✓' : '○'} {t('set')} {i + 1} · {num(s.weight, 1)}{s.weight === null ? '' : ' kg'} × {num(s.reps)}{e.timed ? ' s' : ''}
            </Text>
          ))}
        </Card>
      ))}
    </Screen>
  );
}
