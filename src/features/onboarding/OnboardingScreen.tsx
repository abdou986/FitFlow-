import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { Screen } from '@/components/ui/Screen';
import { SelectCard } from '@/components/ui/SelectCard';
import { Stepper } from '@/components/ui/Stepper';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useI18n } from '@/i18n';
import { isAdult, parseBirthDate } from '@/lib/age';
import { computePlan } from '@/lib/nutrition';
import { useAppStore } from '@/stores/appStore';
import { useTheme } from '@/theme/useTheme';
import type { ActivityLevel, Goal, Profile, Sex } from '@/types';
import { PlanCard } from '../profile/PlanCard';
import { ActivityPicker, GoalPicker, SexPicker } from '../profile/pickers';

type Step = 'about' | 'sex' | 'measures' | 'goal' | 'activity' | 'result';

/** "08042001" → "08/04/2001" while typing. */
const mask = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 8);
  return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join('/');
};

export function OnboardingScreen() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const { completeOnboarding, signOut } = useAppStore.getState();
  const [index, setIndex] = useState(0);
  const [name, setName] = useState('');
  const [birth, setBirth] = useState('');
  const [consent, setConsent] = useState(false);
  const [sex, setSex] = useState<Sex | null>(null);
  const [weight, setWeight] = useState(67);
  const [height, setHeight] = useState(171);
  const [goal, setGoal] = useState<Goal>('none');
  const [activity, setActivity] = useState<ActivityLevel>('moderate');
  const [touched, setTouched] = useState(false);

  const birthDate = parseBirthDate(birth);
  const adult = isAdult(birthDate);
  // Health steps exist only for consenting adults.
  const steps: Step[] = adult && consent ? ['about', 'sex', 'measures', 'goal', 'activity', 'result'] : ['about', 'result'];
  const step = steps[Math.min(index, steps.length - 1)]!;
  const useHealth = adult && consent;

  const profile: Profile = {
    displayName: name.trim(), birthDate: birthDate ?? '', activity,
    sex: useHealth ? sex : null, weightKg: useHealth ? weight : null, heightCm: useHealth ? height : null,
    goal: useHealth ? goal : 'none',
  };
  const plan = computePlan(profile, useHealth);

  const next = () => {
    if (step === 'about' && (!name.trim() || !birthDate)) return setTouched(true);
    if (step === 'result') return completeOnboarding(profile, useHealth);
    setIndex(index + 1);
  };

  return (
    <Screen footer={<Button label={t(step === 'result' ? 'start' : 'continue')} disabled={step === 'sex' && !sex} onPress={next} />}>
      <Header title={`${index + 1}/${steps.length}`} onBack={() => (index > 0 ? setIndex(index - 1) : signOut())} />
      <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: steps.length, now: index + 1 }} style={{ height: 6, borderRadius: 3, backgroundColor: colors.border }}>
        <View style={{ height: 6, borderRadius: 3, width: `${((index + 1) / steps.length) * 100}%`, backgroundColor: colors.brand }} />
      </View>

      {step === 'about' && (
        <>
          <Text variant="overline" tone="brandText">{t('aboutYou')}</Text>
          <Text variant="title1" accessibilityRole="header">{t('aboutTitle')}</Text>
          <Text tone="muted">{t('aboutText')}</Text>
          <TextField label={t('name')} value={name} onChangeText={setName} error={touched && !name.trim() ? t('errRequired') : null} />
          <TextField label={t('birthDate')} icon="calendar" placeholder={t('birthPh')} keyboardType="number-pad" value={birth}
            onChangeText={(v) => setBirth(mask(v))} error={touched && !birthDate ? t('errDate') : null} />
          {adult && (
            <>
              <Text variant="title3">{t('healthTitle')}</Text>
              <SelectCard checkbox title={t('healthConsent')} selected={consent} onPress={() => setConsent(!consent)} />
            </>
          )}
        </>
      )}
      {step === 'sex' && (
        <>
          <Text variant="title1" accessibilityRole="header">{t('sex')}</Text>
          <SexPicker value={sex} onChange={setSex} />
        </>
      )}
      {step === 'measures' && (
        <>
          <Text variant="title1" accessibilityRole="header">{t('measuresTitle')}</Text>
          <Text tone="muted">{t('measuresText')}</Text>
          <Stepper label={t('weight')} unit="kg" value={weight} min={35} max={220} step={0.5} onChange={setWeight} />
          <Stepper label={t('height')} unit="cm" value={height} min={120} max={230} step={1} onChange={setHeight} />
        </>
      )}
      {step === 'goal' && (
        <>
          <Text variant="title1" accessibilityRole="header">{t('goalTitle')}</Text>
          <GoalPicker value={goal} onChange={setGoal} />
        </>
      )}
      {step === 'activity' && (
        <>
          <Text variant="title1" accessibilityRole="header">{t('activityTitle')}</Text>
          <ActivityPicker value={activity} onChange={setActivity} />
        </>
      )}
      {step === 'result' && (
        <>
          <Text variant="title1" center accessibilityRole="header">{t('readyTitle')}</Text>
          {plan ? (
            <>
              <PlanCard plan={plan} />
              <Text variant="caption" tone="muted" center>{t('readyPlan')}</Text>
            </>
          ) : (
            <Card><Text center>{t(adult ? 'readyNoTarget' : 'readyMinor')}</Text></Card>
          )}
        </>
      )}
    </Screen>
  );
}
