import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { goBack } from '@/components/ui/Header';
import { IconButton } from '@/components/ui/IconButton';
import { Dialog } from '@/components/ui/Overlays';
import { Stepper } from '@/components/ui/Stepper';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { useAppStore } from '@/stores/appStore';
import { useToastStore } from '@/stores/toastStore';
import { radius, space } from '@/theme/tokens';
import { useTheme } from '@/theme/useTheme';
import { NutritionPreview } from './NutritionPreview';

/** A real overlay: Today stays visible behind it. */
export function EntrySheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useI18n();
  const { colors } = useTheme();
  const inset = useSafeAreaInsets();
  const entry = useAppStore((s) => s.entries.find((e) => e.id === id));
  const [grams, setGrams] = useState(entry?.grams ?? 100);
  const [confirm, setConfirm] = useState(false);
  const done = (message: 'updated' | 'removed') => {
    useToastStore.getState().show(t(message));
    goBack();
  };

  return (
    <View style={{ flex: 1, justifyContent: 'flex-end' }}>
      <Pressable accessibilityRole="button" accessibilityLabel={t('close')} onPress={goBack}
        style={{ position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: colors.backdrop }} />
      <View accessibilityViewIsModal style={{ maxHeight: '90%', width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: colors.bg, borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet }}>
        <ScrollView contentContainerStyle={{ padding: space.xl, paddingBottom: inset.bottom + space.xl, gap: space.md }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text variant="overline" tone="brandText">{t('entry')}</Text>
              <Text variant="title2" accessibilityRole="header">{entry?.name ?? t('entryMissing')}</Text>
            </View>
            <IconButton icon="close" label={t('close')} onPress={goBack} />
          </View>
          {entry && (
            <>
              {entry.recipe
                ? <Stepper label={t('servings')} unit="×" value={grams / 100} min={0.5} max={20} step={0.5} onChange={(n) => setGrams(n * 100)} />
                : <Stepper label={t('portion')} unit="g" value={grams} min={1} max={5000} step={10} onChange={setGrams} />}
              <NutritionPreview per100g={entry.per100g} grams={grams} />
              <Button label={t('update')} onPress={() => { useAppStore.getState().updateEntry(entry.id, grams); done('updated'); }} />
              <Button label={t('delete')} variant="danger" icon="trash" onPress={() => setConfirm(true)} />
            </>
          )}
        </ScrollView>
      </View>
      <Dialog visible={confirm} danger title={t('deleteEntryTitle')} confirmLabel={t('delete')} onCancel={() => setConfirm(false)}
        onConfirm={() => { setConfirm(false); if (entry) useAppStore.getState().removeEntry(entry.id); done('removed'); }}>
        <Text tone="muted" center>{t('deleteEntryText')}</Text>
      </Dialog>
    </View>
  );
}
