import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme/theme';
import { touchTarget } from '@/theme/tokens';

import { Icon, type IconName } from './icon';
import { Text, type TextTone } from './text';

export type ButtonVariant = 'primary' | 'secondary' | 'destructive' | 'ghost';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  icon?: IconName;
  disabled?: boolean;
  loading?: boolean;
  accessibilityHint?: string;
  /** For option pickers: announces the current choice to screen readers. */
  selected?: boolean;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled = false,
  loading = false,
  accessibilityHint,
  selected,
}: ButtonProps) {
  const { colors, radius, elevation } = useTheme();
  const inactive = disabled || loading;

  const looks: Record<ButtonVariant, { bg: string; border: string; tone: TextTone; fg: string }> = {
    primary: { bg: colors.brand, border: colors.brand, tone: 'onBrand', fg: colors.onBrand },
    secondary: { bg: colors.surface, border: colors.border, tone: 'primary', fg: colors.textPrimary },
    destructive: { bg: colors.surface, border: colors.border, tone: 'danger', fg: colors.danger },
    ghost: { bg: 'transparent', border: 'transparent', tone: 'brand', fg: colors.brandStrong },
  };
  const look = looks[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: inactive, busy: loading, selected }}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight: size === 'md' ? 52 : touchTarget,
          paddingHorizontal: size === 'md' ? 20 : 16,
          alignSelf: size === 'md' ? 'stretch' : 'flex-start',
          borderRadius: radius.lg,
          backgroundColor: look.bg,
          borderColor: look.border,
          boxShadow: variant === 'primary' && !inactive ? elevation.low : undefined,
          opacity: inactive ? 0.5 : pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}>
      {loading ? (
        <ActivityIndicator color={look.fg} />
      ) : (
        <View style={styles.content}>
          {icon && <Icon name={icon} size={18} color={look.fg} />}
          <Text variant="bodyStrong" tone={look.tone}>
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});