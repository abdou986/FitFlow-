import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';

interface Props { children: ReactNode; footer?: ReactNode; tab?: boolean }

/** Scrollable page with an optional sticky footer. Centered and capped on wide screens. */
export function Screen({ children, footer, tab }: Props) {
  const { colors } = useTheme();
  const inset = useSafeAreaInsets();
  const column = { width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: space.xl, gap: space.lg } as const;
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView keyboardShouldPersistTaps="handled"
        contentContainerStyle={[column, { paddingTop: inset.top + space.md, paddingBottom: tab || footer ? space.xxl : inset.bottom + space.xxl, flexGrow: 1 }]}>
        {children}
      </ScrollView>
      {footer && <View style={[column, { paddingTop: space.md, paddingBottom: inset.bottom + space.md }]}>{footer}</View>}
    </KeyboardAvoidingView>
  );
}
