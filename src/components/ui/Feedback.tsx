import { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { radius, space } from '@/theme/tokens';
import { useReducedMotion, useTheme } from '@/theme/useTheme';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface EmptyProps { icon: IconName; title: string; text?: string; action?: { label: string; onPress(): void } }

export function EmptyState({ icon, title, text, action }: EmptyProps) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: space.md, padding: space.xxl, backgroundColor: colors.surface, borderRadius: radius.xl }}>
      <View style={{ width: 80, height: 80, borderRadius: 24, backgroundColor: colors.brandSoft, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={40} color={colors.brandText} />
      </View>
      <Text variant="title3" center>{title}</Text>
      {text ? <Text tone="muted" center>{text}</Text> : null}
      {action && <View style={{ alignSelf: 'stretch' }}><Button label={action.label} onPress={action.onPress} /></View>}
    </View>
  );
}

export function Banner({ text, icon = 'wifi' }: { text: string; icon?: IconName }) {
  const { colors } = useTheme();
  return (
    <View accessibilityRole="alert" style={{ flexDirection: 'row', gap: 8, alignItems: 'center', padding: 12, borderRadius: radius.md, backgroundColor: colors.warnBg }}>
      <Icon name={icon} size={18} color={colors.warnText} />
      <Text variant="sub" tone="warnText" style={{ flex: 1 }}>{text}</Text>
    </View>
  );
}

export function Skeleton({ heights = [180, 120, 90, 90] }: { heights?: number[] }) {
  const { colors } = useTheme();
  const reduced = useReducedMotion();
  const opacity = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (reduced) return;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(opacity, { toValue: 0.4, duration: 600, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [reduced, opacity]);
  return (
    <Animated.View accessibilityRole="progressbar" style={{ gap: space.md, opacity }}>
      {heights.map((height, i) => <View key={i} style={{ height, borderRadius: radius.lg, backgroundColor: colors.border }} />)}
    </Animated.View>
  );
}
