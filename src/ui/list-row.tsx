import { Pressable, StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme/theme';

import { Icon } from './icon';
import { Text } from './text';

export interface ListRowProps {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  /** First and last rows of a group get the rounded corners. */
  position?: 'single' | 'first' | 'middle' | 'last';
}

export function ListRow({ title, subtitle, onPress, position = 'single' }: ListRowProps) {
  const { colors, radius, spacing } = useTheme();
  const roundTop = position === 'single' || position === 'first';
  const roundBottom = position === 'single' || position === 'last';

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: pressed ? colors.surfaceSunken : colors.surface,
          paddingHorizontal: spacing.md,
          gap: spacing.sm,
          borderTopLeftRadius: roundTop ? radius.lg : 0,
          borderTopRightRadius: roundTop ? radius.lg : 0,
          borderBottomLeftRadius: roundBottom ? radius.lg : 0,
          borderBottomRightRadius: roundBottom ? radius.lg : 0,
          borderBottomWidth: roundBottom ? 0 : StyleSheet.hairlineWidth,
          borderBottomColor: colors.border,
        },
      ]}>
      <View style={styles.text}>
        <Text variant="bodyStrong">{title}</Text>
        {subtitle ? (
          <Text variant="subhead" tone="secondary">
            {subtitle}
          </Text>
        ) : null}
      </View>
      {onPress ? <Icon name="forward" size={16} color={colors.textSecondary} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: { flex: 1, gap: 2, paddingVertical: 10 },
});