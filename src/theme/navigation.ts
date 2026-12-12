import { DarkTheme, DefaultTheme, type Theme } from 'expo-router';
import { useMemo } from 'react';

import { useTheme } from './theme';
import { fontFamilies } from './tokens';

/** Colors for native headers, sheets and transitions. */
export function useNavigationTheme(): Theme {
  const { scheme, colors } = useTheme();
  return useMemo(() => {
    const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.brandStrong,
        background: colors.canvas,
        card: colors.canvas,
        text: colors.textPrimary,
        border: colors.border,
        notification: colors.danger,
      },
    };
  }, [scheme, colors]);
}

/** Shared header styling for every stack. */
export function useStackScreenOptions() {
  const { colors } = useTheme();
  return useMemo(
    () => ({
      headerShadowVisible: false,
      headerBackButtonDisplayMode: 'minimal' as const,
      headerTintColor: colors.brandStrong,
      headerStyle: { backgroundColor: colors.canvas },
      headerTitleStyle: { fontFamily: fontFamilies[700], color: colors.textPrimary },
      contentStyle: { backgroundColor: colors.canvas },
    }),
    [colors],
  );
}