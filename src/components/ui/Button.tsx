import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { radius } from '@/theme/tokens';
import { useReducedMotion, useTheme } from '@/theme/useTheme';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface Props {
  label: string;
  onPress(): void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'onDark';
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
}

export function Button({ label, onPress, variant = 'primary', icon, disabled, loading }: Props) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const color = { primary: colors.onBrand, secondary: colors.text, danger: colors.danger, ghost: colors.brandText, onDark: '#FFFFFF' }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled, busy: !!loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' && { backgroundColor: colors.brand },
        (variant === 'secondary' || variant === 'danger') && { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 },
        variant === 'onDark' && { backgroundColor: '#FFFFFF12', borderColor: '#FFFFFF26', borderWidth: 1 },
        pressed && { opacity: 0.85 },
        pressed && !reduced && { transform: [{ scale: 0.98 }] },
        disabled && { opacity: 0.5 },
      ]}
    >
      {loading ? <ActivityIndicator color={color} /> : (
        <View style={styles.row}>
          {icon && <Icon name={icon} size={19} color={color} />}
          <Text variant="bodyStrong" center style={{ color, flexShrink: 1 }}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { minHeight: 52, borderRadius: radius.lg, paddingHorizontal: 20, paddingVertical: 8, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
