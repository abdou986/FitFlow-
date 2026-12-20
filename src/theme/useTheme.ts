import { useEffect, useState } from 'react';
import { AccessibilityInfo, useColorScheme } from 'react-native';
import { useAppStore } from '@/stores/appStore';
import { dark, light } from './tokens';

export function useTheme() {
  const system = useColorScheme();
  const mode = useAppStore((s) => s.themeMode);
  const isDark = mode === 'dark' || (mode === 'system' && system === 'dark');
  return { colors: isDark ? dark : light, isDark };
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => sub.remove();
  }, []);
  return reduced;
}
