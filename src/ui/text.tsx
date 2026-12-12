import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { useTheme } from '@/theme/theme';
import { fontFamilies, type TypographyVariant } from '@/theme/tokens';

export type TextTone =
  | 'primary'
  | 'secondary'
  | 'brand'
  | 'danger'
  | 'inverse'
  | 'inverseSecondary'
  | 'onBrand';

export interface TextProps extends RNTextProps {
  variant?: TypographyVariant;
  tone?: TextTone;
  align?: 'left' | 'center' | 'right';
}

export function Text({ variant = 'body', tone = 'primary', align, style, ...rest }: TextProps) {
  const { colors, typography } = useTheme();
  const t = typography[variant];
  const color = {
    primary: colors.textPrimary,
    secondary: colors.textSecondary,
    brand: colors.brandStrong,
    danger: colors.danger,
    inverse: colors.textInverse,
    inverseSecondary: colors.textInverseSecondary,
    onBrand: colors.onBrand,
  }[tone];

  return (
    <RNText
      maxFontSizeMultiplier={variant === 'display' ? 1.3 : 1.8}
      style={[
        {
          color,
          fontFamily: fontFamilies[t.weight],
          fontSize: t.fontSize,
          lineHeight: t.lineHeight,
          letterSpacing: 'letterSpacing' in t ? t.letterSpacing : undefined,
          textTransform: 'textTransform' in t ? t.textTransform : undefined,
          fontVariant: 'tabular' in t && t.tabular ? ['tabular-nums'] : undefined,
          textAlign: align,
        },
        style,
      ]}
      {...rest}
    />
  );
}