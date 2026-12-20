import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { goBack, Header } from '@/components/ui/Header';
import { Screen } from '@/components/ui/Screen';
import { Stepper } from '@/components/ui/Stepper';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useI18n } from '@/i18n';
import { isAdult } from '@/lib/age';
import { computePlan } from '@/lib/nutrition';
import { useAppStore } from '@/stores/appStore';
import type { Profile } from '@/types';
import { PlanCard } from './PlanCard';
import { ActivityPicker, GoalPicker, SexPicker } from './pickers';

export function EditProfileScreen() {
  const profile = useAppStore((s) => s.profile);
  return profile ? <Form initial={profile} /> : null;
}

function Form({ initial }: { initial: Profile }) {
  const { t } = useI18n();
  const health = useAppStore((s) => s.consents.health);
  const [draft, setDraft] = useState(initial);
  const set = (patch: Partial<Profile>) => setDraft((d) => ({ ...d, ...patch }));
  const adult = isAdult(initial.birthDate);
  const full = { ...draft, weightKg: draft.weightKg ?? 67, heightCm: draft.heightCm ?? 171 };
  const plan = computePlan(full, health);

  const save = () => {
    const { birthDate, ...patch } = adult && health ? full : { ...initial, displayName: draft.displayName };
    useAppStore.getState().updateProfile({ ...patch, displayName: draft.displayName.trim() });
    goBack();
  };

  return (
    <Screen footer={<Button label={t('save')} disabled={!draft.displayName.trim()} onPress={save} />}>
      <Header title={t('editTitle')} />
      <TextField label={t('name')} value={draft.displayName} onChangeText={(displayName) => set({ displayName })}
        error={draft.displayName.trim() ? null : t('errRequired')} />
      {adult && !health && <Card><Text tone="muted">{t('needConsent')}</Text></Card>}
      {adult && health && (
        <>
          <SexPicker value={draft.sex} onChange={(sex) => set({ sex })} />
          <Stepper label={t('weight')} unit="kg" value={full.weightKg} min={35} max={220} step={0.5} onChange={(weightKg) => set({ weightKg })} />
          <Stepper label={t('height')} unit="cm" value={full.heightCm} min={120} max={230} step={1} onChange={(heightCm) => set({ heightCm })} />
          <Text variant="title3">{t('goalTitle')}</Text>
          <GoalPicker value={draft.goal} onChange={(goal) => set({ goal })} />
          <Text variant="title3">{t('activityTitle')}</Text>
          <ActivityPicker value={draft.activity} onChange={(activity) => set({ activity })} />
          {plan && <PlanCard plan={plan} title={t('preview')} />}
        </>
      )}
    </Screen>
  );
}
