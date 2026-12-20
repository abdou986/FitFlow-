import { useEffect, useState } from 'react';
import { TextInput, View } from 'react-native';
import { useI18n } from '@/i18n';
import { parseOptionalNumber } from '@/lib/validation';
import { radius } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { IconButton } from './IconButton';
import { Text } from './Text';

interface Props { label: string; unit: string; value: number; min: number; max: number; step: number; onChange(v: number): void }

/** Typing is free; the value is validated on blur, so it never snaps to the minimum mid-entry. */
export function Stepper({ label, unit, value, min, max, step, onChange }: Props) {
  const { colors } = useTheme();
  const { t, lang } = useI18n();
  const format = (n: number) => (lang === 'fr' ? String(n).replace('.', ',') : String(n));
  const [draft, setDraft] = useState(format(value));
  const [error, setError] = useState(false);
  useEffect(() => { setDraft(format(value)); setError(false); }, [value, lang]);
  const clamp = (n: number) => Math.round(Math.min(max, Math.max(min, n)) * 10) / 10;

  const type = (text: string) => {
    setDraft(text);
    const n = parseOptionalNumber(text);
    if (typeof n === 'number' && n >= min && n <= max) { setError(false); onChange(n); }
  };
  const blur = () => {
    const n = parseOptionalNumber(draft);
    const bad = typeof n !== 'number' || n < min || n > max;
    setError(bad);
    if (bad) setDraft(format(value));
  };

  return (
    <View style={{ backgroundColor: colors.surface, borderRadius: radius.xl, padding: 16, gap: 8, borderWidth: 1, borderColor: colors.border }}>
      <Text variant="sub">{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <IconButton icon="minus" label={`${t('decrease')} ${label}`} onPress={() => onChange(clamp(value - step))} />
        <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'baseline', gap: 6, backgroundColor: colors.surface2, borderRadius: radius.lg }}>
          <TextInput accessibilityLabel={`${label} (${unit})`} keyboardType="decimal-pad" value={draft} onChangeText={type} onBlur={blur}
            selectTextOnFocus style={{ width: 100, textAlign: 'right', fontSize: 30, fontWeight: '800', color: colors.text, minHeight: 56 }} />
          <Text variant="sub" tone="muted" style={{ minWidth: 40 }}>{unit}</Text>
        </View>
        <IconButton icon="plus" label={`${t('increase')} ${label}`} onPress={() => onChange(clamp(value + step))} />
      </View>
      {error && <Text variant="caption" tone="danger">⚠ {t('errRange', { min, max })}</Text>}
    </View>
  );
}
