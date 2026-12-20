import { useState } from 'react';
import { Platform, ScrollView, Share } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Header } from '@/components/ui/Header';
import { ListRow, SwitchRow } from '@/components/ui/ListRow';
import { Dialog } from '@/components/ui/Overlays';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { isAdult } from '@/lib/age';
import { useAppStore } from '@/stores/appStore';

export function PrivacyScreen() {
  const { t } = useI18n();
  const { consents, setConsents, profile, deleteLocalAccount } = useAppStore();
  const [confirm, setConfirm] = useState(false);
  const [exported, setExported] = useState<string | null>(null);

  const exportData = async () => {
    const { session, profile, consents, entries, logs, favorites } = useAppStore.getState();
    const json = JSON.stringify({ email: session?.email, profile, consents, entries, workouts: logs, savedRecipes: favorites }, null, 2);
    if (Platform.OS === 'web') return setExported(json);
    await Share.share({ message: json }).catch(() => setExported(json));
  };

  return (
    <Screen>
      <Header title={t('privacy')} />
      <Text variant="title2">{t('privacyIntro')}</Text>
      <Text tone="muted">{t('privacyNotice')}</Text>
      <Text variant="title3">{t('consents')}</Text>
      <Card>
        {isAdult(profile?.birthDate) && (
          <SwitchRow title={t('healthData')} subtitle={t('healthDataSub')} value={consents.health} onChange={(health) => setConsents({ health })} />
        )}
        <SwitchRow title={t('analytics')} subtitle={t('analyticsSub')} value={consents.analytics} onChange={(analytics) => setConsents({ analytics })} />
      </Card>
      <Text variant="title3">{t('dataMgmt')}</Text>
      <Card>
        <ListRow icon="download" title={t('export')} subtitle={t('exportSub')} onPress={() => void exportData()} />
        <ListRow icon="trash" danger title={t('deleteAccount')} subtitle={t('deleteSub')} onPress={() => setConfirm(true)} />
      </Card>
      <Dialog visible={confirm} danger title={t('deleteTitle')} confirmLabel={t('deleteAccount')} onConfirm={deleteLocalAccount} onCancel={() => setConfirm(false)}>
        <Text tone="muted" center>{t('deleteText')}</Text>
      </Dialog>
      <Dialog visible={exported !== null} title={t('export')} confirmLabel={t('close')} onConfirm={() => setExported(null)}>
        <ScrollView style={{ maxHeight: 320 }}><Text variant="caption" selectable>{exported}</Text></ScrollView>
      </Dialog>
    </Screen>
  );
}
