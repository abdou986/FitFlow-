import { useState } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';
import { useI18n } from '@/i18n';
import { radius } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon, type IconName } from './Icon';
import { IconButton } from './IconButton';
import { Text } from './Text';

interface Props extends TextInputProps { label: string; icon?: IconName; error?: string | null }

export function TextField({ label, icon, error, secureTextEntry, ...rest }: Props) {
  const { colors } = useTheme();
  const { t } = useI18n();
  const [shown, setShown] = useState(false);
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <Text variant="sub">{label}</Text>
      <View style={{
        flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 52, paddingLeft: 14, paddingRight: secureTextEntry ? 2 : 14,
        borderWidth: 1, borderRadius: radius.md, backgroundColor: colors.surface,
        borderColor: error ? colors.danger : focused ? colors.brandText : colors.border,
      }}>
        {icon && <Icon name={icon} size={18} color={colors.muted} />}
        <TextInput
          {...rest}
          accessibilityLabel={error ? `${label}. ${error}` : label}
          secureTextEntry={secureTextEntry && !shown}
          placeholderTextColor={colors.muted}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{ flex: 1, minWidth: 0, color: colors.text, fontSize: 16, paddingVertical: 12 }}
        />
        {secureTextEntry && <IconButton icon="eye" label={t(shown ? 'hidePassword' : 'showPassword')} onPress={() => setShown(!shown)} />}
      </View>
      {error ? <Text variant="caption" tone="danger" accessibilityLiveRegion="polite">⚠ {error}</Text> : null}
    </View>
  );
}
