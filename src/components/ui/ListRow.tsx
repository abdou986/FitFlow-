import type { ReactNode } from 'react';
import { Pressable, Switch, View } from 'react-native';
import { useTheme } from '@/theme/useTheme';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface Props { title: string; subtitle?: string; icon?: IconName; trailing?: ReactNode; onPress?(): void; danger?: boolean }

export function ListRow({ title, subtitle, icon, trailing, onPress, danger }: Props) {
  const { colors } = useTheme();
  const body = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, paddingVertical: 8 }}>
      {icon && <Icon name={icon} color={danger ? colors.danger : colors.brandText} />}
      <View style={{ flex: 1 }}>
        <Text variant="bodyStrong" tone={danger ? 'danger' : 'text'}>{title}</Text>
        {subtitle ? <Text variant="caption" tone="muted">{subtitle}</Text> : null}
      </View>
      {trailing ?? (onPress ? <Icon name="forward" size={18} color={colors.muted} /> : null)}
    </View>
  );
  return onPress ? (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}>{body}</Pressable>
  ) : body;
}

/** The switch is a sibling of the text, never nested inside a button. */
export function SwitchRow({ value, onChange, ...row }: Omit<Props, 'trailing' | 'onPress'> & { value: boolean; onChange(v: boolean): void }) {
  const { colors } = useTheme();
  return (
    <ListRow {...row} trailing={
      <Switch accessibilityLabel={row.title} value={value} onValueChange={onChange} trackColor={{ true: colors.brand, false: colors.muted }} />
    } />
  );
}
