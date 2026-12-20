import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from '@/theme/useTheme';

export function ProgressRing({ ratio, label, children, size = 140 }: { ratio: number; label: string; children: ReactNode; size?: number }) {
  const { colors } = useTheme();
  const r = size / 2 - 6;
  const length = 2 * Math.PI * r;
  return (
    <View accessible accessibilityLabel={label} style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.heroTrack} strokeWidth={10} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.brand} strokeWidth={10} fill="none" strokeLinecap="round"
          strokeDasharray={`${length}`} strokeDashoffset={length * (1 - Math.min(1, Math.max(0, ratio)))} />
      </Svg>
      {children}
    </View>
  );
}

export function Bar({ ratio, color }: { ratio: number; color: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ height: 6, borderRadius: 6, backgroundColor: colors.surface2, overflow: 'hidden' }}>
      <View style={{ height: 6, width: `${Math.min(100, Math.max(0, ratio * 100))}%`, backgroundColor: color }} />
    </View>
  );
}
