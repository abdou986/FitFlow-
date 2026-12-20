import { Pressable, View } from 'react-native';
import { radius, TOUCH } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { Text } from './Text';

interface Props<T extends string> { options: readonly { value: T; label: string }[]; value: NoInfer<T> | ''; onChange(v: NoInfer<T>): void }

export function ChipGroup<T extends string>({ options, value, onChange }: Props<T>) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable key={o.value} accessibilityRole="radio" accessibilityState={{ checked: on }} onPress={() => onChange(o.value)}
            style={{ minHeight: TOUCH, justifyContent: 'center', paddingHorizontal: 16, borderRadius: radius.pill, borderWidth: 1,
              backgroundColor: on ? colors.hero : colors.surface, borderColor: on ? colors.brand : colors.border }}>
            <Text variant="sub" tone={on ? 'heroText' : 'muted'}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
