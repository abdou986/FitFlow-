import { router } from 'expo-router';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ChipGroup } from '@/components/ui/Chip';
import { Header } from '@/components/ui/Header';
import { ListRow, SwitchRow } from '@/components/ui/ListRow';
import { Dialog } from '@/components/ui/Overlays';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { useAppStore } from '@/stores/appStore';

export function SettingsScreen() {
  const { t } = useI18n();
  const { themeMode, setThemeMode, language, setLanguage, simulateOffline, setSimulateOffline, signOut } = useAppStore();
  const [confirm, setConfirm] = useState(false);
  return (
    <Screen>
      <Header title={t('settings')} />
      <Text variant="overline" tone="muted">{t('appearance')}</Text>
      <ChipGroup value={themeMode} onChange={setThemeMode}
        options={(['system', 'light', 'dark'] as const).map((m) => ({ value: m, label: t(`theme_${m}`) }))} />
      <Text variant="overline" tone="muted">{t('language')}</Text>
      <ChipGroup value={language} onChange={setLanguage} options={[{ value: 'fr', label: 'Français' }, { value: 'en', label: 'English' }]} />
      <Card>
        <ListRow icon="lock" title={t('privacy')} subtitle={t('privacySub')} onPress={() => router.push('/privacy')} />
      </Card>
      {__DEV__ && (
        <>
          <Text variant="overline" tone="muted">{t('developer')}</Text>
          <Card><SwitchRow icon="wifi" title={t('simulateOffline')} value={simulateOffline} onChange={setSimulateOffline} /></Card>
        </>
      )}
      <Button variant="danger" label={t('signOut')} onPress={() => setConfirm(true)} />
      <Dialog visible={confirm} title={t('signOutTitle')} confirmLabel={t('signOut')} onConfirm={signOut} onCancel={() => setConfirm(false)}>
        <Text tone="muted" center>{t('signOutText')}</Text>
      </Dialog>
    </Screen>
  );
}
