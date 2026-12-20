import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { ListRow } from '@/components/ui/ListRow';
import { Screen } from '@/components/ui/Screen';
import { StatStrip } from '@/components/ui/Stat';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { catalog } from '@/services/catalog';
import { useAppStore } from '@/stores/appStore';
import { useTheme } from '@/theme/useTheme';
import { Missing } from '../common/Missing';
import { ART } from './ProgramCard';

export function ProgramScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t, lang } = useI18n();
  const { colors } = useTheme();
  const birthDate = useAppStore((s) => s.profile?.birthDate);
  const program = catalog.programsFor(birthDate).find((p) => p.id === id);
  if (!program) return <Missing />;
  const open = (sessionId: string) => router.push({ pathname: '/session/[id]', params: { id: sessionId } });
  const count = program.sessions.length;
  // Spread the sessions over the week so it always matches the session count.
  const trainingDays = new Set(program.sessions.map((_, i) => Math.floor((i * 7) / count)));
  const days = lang === 'fr' ? ['L', 'M', 'M', 'J', 'V', 'S', 'D'] : ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const level = t(`level_${program.level}`);

  return (
    <Screen footer={<Button icon="dumbbell" label={t('startProgram')} onPress={() => open(program.sessions[0]!.id)} />}>
      <Header title="" />
      <Card style={{ backgroundColor: ART[program.focus] }}>
        <Text variant="overline" tone="heroMuted">{t('weeks', { n: program.weeks }).toUpperCase()}</Text>
        <Text variant="title1" tone="heroText" accessibilityRole="header">{program.name}</Text>
        <Text variant="sub" tone="heroText">{program.description}</Text>
      </Card>
      <StatStrip items={[
        { value: String(count), label: t('perWeek') },
        { value: `${program.sessions[0]!.minutes} ${t('minutes')}`, label: t('estimated') },
        { value: level, label: t(`focus_${program.focus}`) },
      ]} />
      <Text variant="title3">{t('yourWeek')}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {days.map((d, i) => {
          const train = trainingDays.has(i);
          return (
            <View key={i} accessible accessibilityLabel={`${d} : ${t(train ? 'trainDay' : 'restDay')}`} style={{ alignItems: 'center', gap: 6 }}>
              <Text variant="caption" tone="muted">{d}</Text>
              <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: train ? colors.brand : colors.surface }}>
                <Text variant="sub" tone={train ? 'onBrand' : 'muted'}>{train ? '●' : '—'}</Text>
              </View>
            </View>
          );
        })}
      </View>
      <Text variant="title3">{t('sessions')}</Text>
      <Card>
        {program.sessions.map((s) => (
          <ListRow key={s.id} icon="dumbbell" title={`${s.name} · ${s.minutes} ${t('minutes')}`}
            subtitle={s.exercises.map((e) => catalog.exercise(e.exerciseId)?.name).join(' · ')} onPress={() => open(s.id)} />
        ))}
      </Card>
      <Text variant="caption" tone="muted">{t('generalInfo')}</Text>
    </Screen>
  );
}
