import { Text as RNText, type TextProps } from 'react-native';
import { type } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

const FONT = {
  '400': 'Inter_400Regular', '500': 'Inter_500Medium', '600': 'Inter_600SemiBold',
  '700': 'Inter_700Bold', '800': 'Inter_800ExtraBold',
} as const;

interface Props extends TextProps {
  variant?: keyof typeof type;
  tone?: 'text' | 'muted' | 'brandText' | 'danger' | 'heroText' | 'heroMuted' | 'onBrand' | 'warnText';
  center?: boolean;
}

/** Scales with the device text-size setting. Nothing is smaller than 12. */
export function Text({ variant = 'body', tone = 'text', center, style, ...rest }: Props) {
  const { colors } = useTheme();
  const { fontWeight, ...size } = type[variant];
  return (
    <RNText
      {...rest}
      style={[size, { fontFamily: FONT[fontWeight], color: colors[tone] }, center && { textAlign: 'center' }, style]}
    />
  );
}
