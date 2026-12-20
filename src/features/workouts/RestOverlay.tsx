import { useEffect } from 'react';
import { Modal, Vibration, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { ProgressRing } from '@/components/ui/Progress';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { clock, restRemaining } from '@/lib/workout';
import { useNow } from './useNow';

interface Props { endsAt: number; total: number; onChange(endsAt: number | null): void }

export function RestOverlay({ endsAt, total, onChange }: Props) {
  const { t } = useI18n();
  const now = useNow(true);
  const left = restRemaining(endsAt, now);
  const over = left === 0;
  useEffect(() => { if (over) Vibration.vibrate(500); }, [over]);
  return (
    <Modal visible transparent onRequestClose={() => onChange(null)}>
      <View accessibilityViewIsModal style={{ flex: 1, backgroundColor: '#0A160EF2', alignItems: 'center', justifyContent: 'center', gap: 24, padding: 24 }}>
        <Text variant="title2" style={{ color: '#FFFFFF' }} accessibilityLiveRegion="polite">{t(over ? 'restDone' : 'rest')}</Text>
        <ProgressRing size={220} ratio={left / total} label={clock(left)}>
          <Text variant="display" tone="heroText">{clock(left)}</Text>
        </ProgressRing>
        <View style={{ width: '100%', maxWidth: 320, gap: 10 }}>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}><Button variant="onDark" label="−15 s" onPress={() => onChange(Math.max(Date.now(), endsAt - 15000))} /></View>
            <View style={{ flex: 1 }}><Button variant="onDark" label="+15 s" onPress={() => onChange(Math.max(Date.now(), endsAt) + 15000)} /></View>
          </View>
          <Button label={t(over ? 'continue' : 'skipRest')} onPress={() => onChange(null)} />
        </View>
      </View>
    </Modal>
  );
}
