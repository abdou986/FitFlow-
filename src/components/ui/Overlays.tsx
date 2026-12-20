import { useEffect, type ReactNode } from 'react';
import { AccessibilityInfo, Modal, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useI18n } from '@/i18n';
import { useToastStore } from '@/stores/toastStore';
import { radius, space } from '@/theme/tokens';
import { useReducedMotion, useTheme } from '@/theme/useTheme';
import { Button } from './Button';
import { Icon } from './Icon';
import { Text } from './Text';

interface DialogProps {
  visible: boolean; title: string; children: ReactNode; confirmLabel: string; danger?: boolean;
  onConfirm(): void; onCancel?(): void;
}

export function Dialog({ visible, title, children, confirmLabel, danger, onConfirm, onCancel }: DialogProps) {
  const { colors } = useTheme();
  const { t } = useI18n();
  const reduced = useReducedMotion();
  return (
    <Modal visible={visible} transparent animationType={reduced ? 'none' : 'fade'} onRequestClose={onCancel ?? onConfirm}>
      <View style={{ flex: 1, backgroundColor: colors.backdrop, justifyContent: 'center', padding: space.xxl }}>
        <View accessibilityViewIsModal style={{ width: '100%', maxWidth: 360, alignSelf: 'center', backgroundColor: colors.bg, borderRadius: radius.sheet, padding: space.xl, gap: space.md }}>
          <Text variant="title2" center accessibilityRole="header">{title}</Text>
          {children}
          <Button label={confirmLabel} variant={danger ? 'danger' : 'primary'} onPress={onConfirm} />
          {onCancel && <Button label={t('cancel')} variant="secondary" onPress={onCancel} />}
        </View>
      </View>
    </Modal>
  );
}

export function ToastHost() {
  const { message, hide } = useToastStore();
  const { colors } = useTheme();
  const inset = useSafeAreaInsets();
  useEffect(() => {
    if (!message) return;
    AccessibilityInfo.announceForAccessibility(message);
    const id = setTimeout(hide, 2600);
    return () => clearTimeout(id);
  }, [message, hide]);
  if (!message) return null;
  return (
    <View pointerEvents="none" accessibilityLiveRegion="polite" style={{ position: 'absolute', left: space.xl, right: space.xl, bottom: inset.bottom + 90, alignItems: 'center' }}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: colors.hero, borderRadius: radius.lg, padding: 14, width: '100%', maxWidth: 440 }}>
        <Icon name="check" size={18} color={colors.brand} />
        <Text variant="bodyStrong" tone="heroText">{message}</Text>
      </View>
    </View>
  );
}
