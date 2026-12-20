import { router } from 'expo-router';
import { View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconButton } from '@/components/ui/IconButton';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n } from '@/i18n';
import { isAdult } from '@/lib/age';
import { computePlan } from '@/lib/nutrition';
import { useAppStore } from '@/stores/appStore';
import { useTheme } from '@/theme/useTheme';
import { PlanCard } from './PlanCard';

export function ProfileScreen() {
  const { t, num } = useI18n();
  const { colors } = useTheme();
  const { profile, consents, session } = useAppStore();
  if (!profile) return null;
  const plan = computePlan(profile, consents.health);
  const metrics = [
    ['weight', profile.weightKg, 'kg'], ['height', profile.heightCm, 'cm'],
  ] as const;
  return (
    <Screen tab>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text variant="overline" tone="brandText" accessibilityRole="header">{t('profile')}</Text>
        <IconButton icon="settings" label={t('settings')} onPress={() => router.push('/settings')} />
      </View>
      <View style={{ alignItems: 'center', gap: 4 }}>
        <View style={{ width: 84, height: 84, borderRadius: 26, backgroundColor: colors.brandSoft, alignItems: 'center', justifyContent: 'center' }}>
          <Text variant="title1" tone="brandText">{profile.displayName.slice(0, 2).toUpperCase()}</Text>
        </View>
        <Text variant="title2">{profile.displayName}</Text>
        <Text variant="sub" tone="muted">{session?.email}</Text>
      </View>
      <Button variant="secondary" label={t('editProfile')} onPress={() => router.push('/profile-edit')} />
      {isAdult(profile.birthDate) ? (
        <>
          {consents.health && profile.weightKg !== null && (
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {metrics.map(([key, value, unit]) => (
                <Card key={key} style={{ flex: 1, gap: 2 }}>
                  <Text variant="title2">{num(value, 1)} {value === null ? '' : unit}</Text>
                  <Text variant="caption" tone="muted">{t(key)}</Text>
                </Card>
              ))}
            </View>
          )}
          {plan ? <PlanCard plan={plan} title={t('myPlan')} /> : <Card><Text tone="muted">{t('noPlan')}</Text></Card>}
        </>
      ) : <Card><Text tone="muted">{t('minorInfo')}</Text></Card>}
    </Screen>
  );
}
