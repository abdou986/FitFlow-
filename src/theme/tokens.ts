import type { TextStyle } from 'react-native';

/** Raw palette. Components never use these directly; they use `ColorTokens`. */
const palette = {
  green100: '#DCFCE7',
  green400: '#4ADE80',
  green500: '#22C55E',
  green700: '#15803D',
  forest950: '#0D1210',
  forest900: '#102A19',
  forest800: '#15371F',
  forest700: '#153C23',
  ink: '#142019',
  onBrand: '#07130B',
  white: '#FFFFFF',
  blue500: '#3B82F6',
  amber500: '#F59E0B',
  pink500: '#EC4899',
  orange500: '#F97316',
  violet500: '#7654CA',
  red400: '#F87171',
  red700: '#B91C1C',
} as const;

export interface ColorTokens {
  canvas: string;
  surface: string;
  surfaceSunken: string;
  surfaceInverse: string;
  textPrimary: string;
  textSecondary: string;
  textInverse: string;
  textInverseSecondary: string;
  border: string;
  brand: string;
  brandStrong: string;
  brandSubtle: string;
  onBrand: string;
  danger: string;
  dangerSubtle: string;
  warning: string;
  warningSubtle: string;
  protein: string;
  carbs: string;
  fat: string;
  mealBreakfast: string;
  mealBreakfastSubtle: string;
  mealLunch: string;
  mealLunchSubtle: string;
  mealDinner: string;
  mealDinnerSubtle: string;
  mealSnack: string;
  mealSnackSubtle: string;
}

/**
 * Text colors meet WCAG AA (4.5:1) on canvas and surface:
 * textSecondary ≈ 5.1:1 (was #748079 at 3.8:1), brandStrong ≈ 5:1 (was #16A34A at 3.3:1),
 * danger ≈ 6:1 (was #EF4444 at 3.8:1).
 * Enforced by src/theme/__tests__/contrast.test.ts.
 */
export const lightColors: ColorTokens = {
  canvas: '#F4F6F5',
  surface: palette.white,
  surfaceSunken: '#ECEFED',
  surfaceInverse: palette.forest800,
  textPrimary: palette.ink,
  textSecondary: '#5F6B64',
  textInverse: palette.white,
  textInverseSecondary: '#B4C6BA',
  border: '#E1E6E3',
  brand: palette.green500,
  brandStrong: palette.green700,
  brandSubtle: palette.green100,
  onBrand: palette.onBrand,
  danger: palette.red700,
  dangerSubtle: '#FEE2E2',
  warning: '#8A5A0B',
  warningSubtle: '#FFF4D8',
  protein: palette.blue500,
  carbs: palette.amber500,
  fat: palette.pink500,
  mealBreakfast: '#C2410C',
  mealBreakfastSubtle: '#FFF1E7',
  mealLunch: '#1D4ED8',
  mealLunchSubtle: '#E7F0FF',
  mealDinner: palette.violet500,
  mealDinnerSubtle: '#EEEAFD',
  mealSnack: '#BE185D',
  mealSnackSubtle: '#FCE7F3',
};

/** Every tint has a dark counterpart, so nothing stays pastel on a dark screen. */
export const darkColors: ColorTokens = {
  canvas: palette.forest950,
  surface: '#171D19',
  surfaceSunken: '#212923',
  surfaceInverse: palette.forest700,
  textPrimary: '#F2F7F3',
  textSecondary: '#9DACA3',
  textInverse: palette.white,
  textInverseSecondary: '#B4C6BA',
  border: '#2C3630',
  brand: palette.green500,
  brandStrong: palette.green400,
  brandSubtle: palette.forest700,
  onBrand: palette.onBrand,
  danger: palette.red400,
  dangerSubtle: '#3B1717',
  warning: '#F6C35B',
  warningSubtle: '#352A12',
  protein: '#60A5FA',
  carbs: '#FBBF24',
  fat: '#F472B6',
  mealBreakfast: '#FB923C',
  mealBreakfastSubtle: '#3A2210',
  mealLunch: '#60A5FA',
  mealLunchSubtle: '#172A4A',
  mealDinner: '#A78BFA',
  mealDinnerSubtle: '#2A2147',
  mealSnack: '#F472B6',
  mealSnackSubtle: '#3D1530',
};

/** Inter is bundled with the app (no runtime request to Google). One family per weight. */
export const fontFamilies = {
  400: 'Inter_400Regular',
  500: 'Inter_500Medium',
  600: 'Inter_600SemiBold',
  700: 'Inter_700Bold',
  800: 'Inter_800ExtraBold',
} as const;

export type FontWeight = keyof typeof fontFamilies;

interface TypeStyle {
  fontSize: number;
  lineHeight: number;
  weight: FontWeight;
  letterSpacing?: number;
  textTransform?: TextStyle['textTransform'];
  tabular?: boolean;
}

/** Nothing below 12 px. Sizes scale with the phone's text-size setting. */
export const typography = {
  display: { fontSize: 44, lineHeight: 48, weight: 800, letterSpacing: -1.5, tabular: true },
  title1: { fontSize: 28, lineHeight: 34, weight: 800, letterSpacing: -0.8 },
  title2: { fontSize: 22, lineHeight: 28, weight: 700, letterSpacing: -0.4 },
  title3: { fontSize: 17, lineHeight: 24, weight: 700 },
  body: { fontSize: 15, lineHeight: 22, weight: 400 },
  bodyStrong: { fontSize: 15, lineHeight: 22, weight: 600 },
  subhead: { fontSize: 13, lineHeight: 18, weight: 500 },
  caption: { fontSize: 12, lineHeight: 16, weight: 500 },
  overline: { fontSize: 11, lineHeight: 14, weight: 700, letterSpacing: 0.9, textTransform: 'uppercase' },
} as const satisfies Record<string, TypeStyle>;

export type TypographyVariant = keyof typeof typography;

/** 4-point scale. `gutter` is the screen margin. */
export const spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  gutter: 20,
  lg: 24,
  xl: 32,
  xxl: 40,
  xxxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 999,
} as const;

export const elevation = {
  low: '0px 2px 8px rgba(24, 48, 34, 0.06)',
  medium: '0px 10px 28px rgba(24, 48, 34, 0.10)',
  high: '0px 18px 45px rgba(13, 35, 21, 0.22)',
} as const;

export const motion = {
  duration: { fast: 150, base: 250, slow: 420 },
  easing: {
    /** Entrances and transitions. */
    out: [0.22, 1, 0.36, 1] as const,
    /** Confirmations and pops. */
    spring: [0.34, 1.56, 0.64, 1] as const,
  },
} as const;

/** Minimum touch target (iOS 44 pt; Android asks for 48 dp, so rows use 48+). */
export const touchTarget = 44;