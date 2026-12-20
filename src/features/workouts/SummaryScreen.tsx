import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { StatStrip } from '@/components/ui/Stat';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useI18n } from '@/i18n';
import { clock, countSets, records, volume } from '@/lib/workout';
import { catalog } from '@/services/catalog';
import { useAppStore } from '@/stores/appStore';
import { useTheme } from '@/theme/useTheme';
import { Missing } from '../common/Missing';

export function SummaryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, num } = useI18n();
  const { colors } = useTheme();
  const logs = useAppStore((s) => s.logs);
  const log = logs.find((l) => l.id === id);
  const [note, setNote] = useState(log?.note ?? '');
  if (!log) return <Missing />;
  const sets = countSets(log.exercises);
  const save = () => {
    useAppStore.getState().setNote(log.id, note.trim());
    router.dismissTo('/workouts');
    router.push('/history');
  };
  return (
    <Screen footer={<Button label={t('saveNote')} onPress={save} />}>
      <View style={{ alignItems: 'center', gap: 8, paddingTop: 24 }}>
        <View style={{ width: 76, height: 76, borderRadius: 24, backgroundColor: colors.brand, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="check" size={38} color={colors.onBrand} />
        </View>
        <Text variant="overline" tone="brandText">{t('finished').toUpperCase()}</Text>
        <Text variant="title1" accessibilityRole="header">{t('wellDone')}</Text>
      </View>
      <StatStrip items={[
        { value: clock(log.durationSec), label: t('duration') },
        { value: `${num(volume(log.exercises))} kg`, label: t('volume') },
        { value: `${sets.done} / ${sets.total}`, label: t('setsDone') },
      ]} />
      {records(log, logs).map((r) => (
        <Card key={r.exerciseId}>
          <Text variant="overline" tone="brandText">{t('record').toUpperCase()}</Text>
          <Text variant="bodyStrong">{catalog.exercise(r.exerciseId)?.name} · {num(r.weight, 1)} kg</Text>
        </Card>
      ))}
      <TextField label={t('note')} placeholder={t('notePh')} value={note} onChangeText={setNote} />
    </Screen>
  );
}
