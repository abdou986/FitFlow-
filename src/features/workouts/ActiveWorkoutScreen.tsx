import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/Feedback';
import { goBack, Header } from '@/components/ui/Header';
import { IconButton } from '@/components/ui/IconButton';
import { Dialog } from '@/components/ui/Overlays';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { clock, countSets, elapsedSeconds, lastLogFor } from '@/lib/workout';
import { catalog } from '@/services/catalog';
import { useAppStore } from '@/stores/appStore';
import { RestOverlay } from './RestOverlay';
import { SetRow } from './SetRow';
import { useNow } from './useNow';

export function ActiveWorkoutScreen() {
  const { t } = useI18n();
  const inset = useSafeAreaInsets();
  const { active, logs, updateSet, addSet, goToExercise, setRestEnd, togglePause } = useAppStore();
  const [dialog, setDialog] = useState<'finish' | 'abandon' | null>(null);
  const now = useNow(!!active && !active.pausedAt);

  if (!active) {
    return (
      <Screen>
        <Header title="" />
        <EmptyState icon="dumbbell" title={t('noActive')} />
      </Screen>
    );
  }
  const i = active.current;
  const log = active.exercises[i]!;
  const exercise = catalog.exercise(log.exerciseId);
  const previous = lastLogFor(logs, log.exerciseId);
  const sets = countSets(active.exercises);
  const paused = !!active.pausedAt;

  const finish = () => {
    setDialog(null);
    const id = useAppStore.getState().finishWorkout();
    if (id) router.replace({ pathname: '/workout/summary/[id]', params: { id } });
  };
  const abandon = () => {
    setDialog(null);
    useAppStore.getState().abandonWorkout();
    goBack();
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: '#0D1410' }}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ width: '100%', maxWidth: 480, alignSelf: 'center', padding: 16, paddingTop: inset.top + 12, paddingBottom: inset.bottom + 24, gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <IconButton icon="back" label={t('minimize')} onPress={goBack} />
          <View style={{ flex: 1 }}>
            <Text variant="caption" center style={{ color: '#A5B0A8' }}>{t('exerciseOf', { n: i + 1, total: active.exercises.length })}</Text>
            <Text variant="title3" center style={{ color: '#FFFFFF' }}>{clock(elapsedSeconds(active, now))}</Text>
          </View>
          <IconButton icon="close" label={t('abandon')} onPress={() => setDialog('abandon')} />
        </View>
        <View style={{ height: 4, borderRadius: 2, backgroundColor: '#FFFFFF22' }}>
          <View style={{ height: 4, borderRadius: 2, backgroundColor: '#22C55E', width: `${(sets.done / sets.total) * 100}%` }} />
        </View>
        {paused && <Text center style={{ color: '#FCE29A' }}>{t('paused')}</Text>}
        <Text variant="title1" style={{ color: '#FFFFFF' }} accessibilityRole="header">{exercise?.name}</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Text variant="caption" style={{ width: 24, color: '#A5B0A8' }}>#</Text>
          <Text variant="caption" style={{ flex: 1, color: '#A5B0A8' }}>{t('previous')}</Text>
          <Text variant="caption" center style={{ width: 64, color: '#A5B0A8' }}>{t('kg')}</Text>
          <Text variant="caption" center style={{ width: 64, color: '#A5B0A8' }}>{t(log.timed ? 'seconds' : 'reps')}</Text>
          <View style={{ width: 48 }} />
        </View>
        {log.sets.map((set, j) => (
          <SetRow key={`${active.id}-${i}-${j}`} index={j} set={set} previous={previous?.sets[j]}
            onChange={(patch) => updateSet(i, j, patch)}
            onToggle={() => {
              updateSet(i, j, { done: !set.done });
              if (!set.done && !paused) setRestEnd(Date.now() + log.restSeconds * 1000);
            }} />
        ))}
        <Button variant="onDark" icon="plus" label={t('addSet')} onPress={() => addSet(i)} />
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}><Button variant="onDark" label={t('prevExercise')} disabled={i === 0} onPress={() => goToExercise(i - 1)} /></View>
          <View style={{ flex: 1 }}><Button variant="onDark" label={t('nextExercise')} disabled={i === active.exercises.length - 1} onPress={() => goToExercise(i + 1)} /></View>
        </View>
        <Button variant="onDark" label={t(paused ? 'resumeTimer' : 'pause')} onPress={togglePause} />
        <Button label={t('finish')} onPress={() => setDialog('finish')} />
      </ScrollView>
      {active.restEndsAt !== null && dialog === null && <RestOverlay endsAt={active.restEndsAt} total={log.restSeconds} onChange={setRestEnd} />}
      <Dialog visible={dialog === 'finish'} title={t('finishTitle')} confirmLabel={t('finish')} onConfirm={finish} onCancel={() => setDialog(null)}>
        <Text tone="muted" center>{t('finishText', sets)}</Text>
      </Dialog>
      <Dialog visible={dialog === 'abandon'} danger title={t('abandonTitle')} confirmLabel={t('abandon')} onConfirm={abandon} onCancel={() => setDialog(null)}>
        <Text tone="muted" center>{t('abandonText')}</Text>
      </Dialog>
    </KeyboardAvoidingView>
  );
}
