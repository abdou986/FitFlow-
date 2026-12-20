import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { parseOptionalNumber } from '@/lib/validation';
import type { SetLog } from '@/types/activity';

interface Props { index: number; set: SetLog; previous: SetLog | undefined; onChange(p: Partial<SetLog>): void; onToggle(): void }

function NumberCell({ label, value, onChange }: { label: string; value: number | null; onChange(v: number | null): void }) {
  const [text, setText] = useState(value === null ? '' : String(value).replace('.', ','));
  return (
    <TextInput accessibilityLabel={label} keyboardType="decimal-pad" value={text} selectTextOnFocus
      onChangeText={(v) => { setText(v); const n = parseOptionalNumber(v); if (n !== undefined) onChange(n); }}
      style={{ width: 64, minHeight: 48, borderRadius: 10, borderWidth: 1, borderColor: '#3B4B40', backgroundColor: '#18221B', color: '#FFFFFF', textAlign: 'center', fontSize: 16 }} />
  );
}

/** The workout run is always dark, as in the design. */
export function SetRow({ index, set, previous, onChange, onToggle }: Props) {
  const { t, num } = useI18n();
  const n = index + 1;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 4, opacity: set.done ? 0.65 : 1 }}>
      <Text variant="bodyStrong" style={{ width: 24, color: '#FFFFFF' }}>{n}</Text>
      <Text variant="caption" style={{ flex: 1, color: '#A5B0A8' }}>
        {previous?.done ? `${num(previous.weight, 1)} × ${num(previous.reps)}` : '—'}
      </Text>
      <NumberCell label={`${t('set')} ${n} ${t('kg')}`} value={set.weight} onChange={(weight) => onChange({ weight })} />
      <NumberCell label={`${t('set')} ${n} ${t('reps')}`} value={set.reps} onChange={(reps) => onChange({ reps })} />
      <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: set.done }} accessibilityLabel={t('doneSet', { n })} onPress={onToggle}
        style={{ width: 48, height: 48, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center', borderColor: set.done ? '#22C55E' : '#64756A', backgroundColor: set.done ? '#22C55E' : 'transparent' }}>
        <Icon name="check" size={20} color={set.done ? '#081E0F' : '#A5B0A8'} />
      </Pressable>
    </View>
  );
}
