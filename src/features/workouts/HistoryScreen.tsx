import { router } from 'expo-router';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/Feedback';
import { Header } from '@/components/ui/Header';
import { ListRow } from '@/components/ui/ListRow';
import { Screen } from '@/components/ui/Screen';
import { StatStrip } from '@/components/ui/Stat';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { volume } from '@/lib/workout';
import { useAppStore } from '@/stores/appStore';

export function HistoryScreen() {
  const { t, num, lang } = useI18n();
  const logs = useAppStore((s) => s.logs);
  const newest = [...logs].sort((a, b) => b.startedAt - a.startedAt);
  const d = new Date();
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7)).getTime();
  const groups = [
    ['thisWeek', newest.filter((l) => l.startedAt >= monday)],
    ['earlier', newest.filter((l) => l.startedAt < monday)],
  ] as const;
  const minutes = Math.round(logs.reduce((n, l) => n + l.durationSec, 0) / 60);
  return (
    <Screen>
      <Header title={t('history')} />
      {logs.length === 0 ? <EmptyState icon="calendar" title={t('noHistory')} /> : (
        <StatStrip hero items={[
          { value: num(logs.length), label: t('sessions') },
          { value: `${num(minutes)} ${t('minutes')}`, label: t('totalTime') },
          { value: `${num(logs.reduce((n, l) => n + volume(l.exercises), 0))} kg`, label: t('volume') },
        ]} />
      )}
      {groups.filter(([, list]) => list.length > 0).map(([key, list]) => (
        <Card key={key}>
          <Text variant="title3">{t(key)} · {t('sessionsCount', { n: list.length })}</Text>
          {list.map((l) => (
            <ListRow key={l.id} icon="calendar" title={l.name}
              subtitle={`${new Date(l.startedAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short' })} · ${Math.round(l.durationSec / 60)} ${t('minutes')} · ${num(volume(l.exercises))} kg`}
              onPress={() => router.push({ pathname: '/history/[id]', params: { id: l.id } })} />
          ))}
        </Card>
      ))}
    </Screen>
  );
}
