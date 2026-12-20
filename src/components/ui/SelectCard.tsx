import { Pressable, View } from 'react-native';
import { radius } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

interface Props { title: string; detail?: string; icon?: IconName; selected: boolean; onPress(): void; checkbox?: boolean }

export function SelectCard({ title, detail, icon, selected, onPress, checkbox }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable accessibilityRole={checkbox ? 'checkbox' : 'radio'} accessibilityState={{ checked: selected }} onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, minHeight: 60, borderRadius: radius.lg,
        backgroundColor: colors.surface, borderWidth: 2, borderColor: selected ? colors.brand : colors.border }}>
      {icon && <Icon name={icon} color={colors.brandText} />}
      <View style={{ flex: 1 }}>
        <Text variant={checkbox ? 'sub' : 'bodyStrong'}>{title}</Text>
        {detail ? <Text variant="caption" tone="muted">{detail}</Text> : null}
      </View>
      <View style={{ width: 24, height: 24, borderRadius: checkbox ? 6 : 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center',
        borderColor: selected ? colors.brand : colors.muted, backgroundColor: selected ? colors.brand : 'transparent' }}>
        {selected && <Icon name="check" size={16} color={colors.onBrand} />}
      </View>
    </Pressable>
  );
}
