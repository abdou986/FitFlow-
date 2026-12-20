import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/ui/Header';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useI18n, type Key } from '@/i18n';
import { parseOptionalNumber } from '@/lib/validation';
import { useAddEntry, useMealParams } from './useAddEntry';

const FIELDS = [['calories', 'kcal'], ['proteinG', 'protein'], ['carbsG', 'carbs'], ['fatG', 'fat']] as const;

export function ManualFoodScreen() {
  const { t } = useI18n();
  const { meal, date } = useMealParams();
  const add = useAddEntry();
  const [name, setName] = useState('');
  const [portion, setPortion] = useState('100');
  const [values, setValues] = useState({ kcal: '', protein: '', carbs: '', fat: '' });
  const [errors, setErrors] = useState<Record<string, Key>>({});

  const save = () => {
    const next: Record<string, Key> = {};
    const grams = parseOptionalNumber(portion);
    if (!name.trim()) next.name = 'errRequired';
    if (typeof grams !== 'number' || grams < 1 || grams > 5000) next.portion = 'errPortion';
    const parsed = FIELDS.map(([, key]) => {
      const n = parseOptionalNumber(values[key]);
      if (n === undefined) next[key] = 'errNumber';
      return [key, n ?? null] as const;
    });
    setErrors(next);
    if (Object.keys(next).length || typeof grams !== 'number') return;
    // Values are typed for the portion, stored per 100 g. Empty stays null.
    const get = (k: string) => {
      const v = parsed.find(([key]) => key === k)?.[1] ?? null;
      return v === null ? null : (v * 100) / grams;
    };
    add({ date, meal, name: name.trim(), grams, source: 'manual', per100g: { kcal: get('kcal'), protein: get('protein'), carbs: get('carbs'), fat: get('fat') } });
  };
  const err = (k: string) => (errors[k] ? t(errors[k]) : null);

  return (
    <Screen footer={<Button label={t('addTo', { meal: t(meal) })} onPress={save} />}>
      <Header title={t('manual')} />
      <Text tone="muted">{t('manualIntro')}</Text>
      <TextField label={t('foodName')} value={name} onChangeText={setName} error={err('name')} />
      <TextField label={t('portionG')} value={portion} onChangeText={setPortion} keyboardType="decimal-pad" error={err('portion')} />
      {FIELDS.map(([label, key]) => (
        <TextField key={key} label={t(label)} value={values[key]} keyboardType="decimal-pad" error={err(key)}
          onChangeText={(v) => setValues((s) => ({ ...s, [key]: v }))} />
      ))}
    </Screen>
  );
}
