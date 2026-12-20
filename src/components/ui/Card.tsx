import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { radius, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

/** `hero` is the forest-green surface used for key numbers. */
export function Card({ children, hero, style }: { children: ReactNode; hero?: boolean; style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  return (
    <View style={[{ backgroundColor: hero ? colors.hero : colors.surface, borderRadius: hero ? radius.xl : radius.lg, padding: space.lg, gap: space.md }, style]}>
      {children}
    </View>
  );
}
