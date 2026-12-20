import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { Icon, type IconName } from '@/components/ui/Icon';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { useI18n, type Key } from '@/i18n';
import { useTheme } from '@/theme/useTheme';
import { Logo } from '../common/Logo';

const SLIDES: { icon: IconName; title: Key; text: Key; color: string }[] = [
  { icon: 'target', title: 'slide1Title', text: 'slide1Text', color: '#155A2E' },
  { icon: 'dumbbell', title: 'slide2Title', text: 'slide2Text', color: '#1B3163' },
  { icon: 'chef', title: 'slide3Title', text: 'slide3Text', color: '#6E370D' },
];

export function WelcomeScreen() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index] ?? SLIDES[0]!;
  const last = index === SLIDES.length - 1;
  return (
    <Screen footer={
      <View style={{ gap: 10 }}>
        {last ? (
          <>
            <Button label={t('createAccount')} onPress={() => router.push('/signup')} />
            <Button label={t('signIn')} variant="secondary" onPress={() => router.push('/login')} />
          </>
        ) : (
          <>
            <Button label={t('continue')} onPress={() => setIndex(index + 1)} />
            <Button label={t('skip')} variant="ghost" onPress={() => setIndex(SLIDES.length - 1)} />
          </>
        )}
      </View>
    }>
      <Logo compact />
      <View style={{ width: 240, height: 240, borderRadius: 120, backgroundColor: slide.color, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginTop: 24 }}>
        <View style={{ position: 'absolute', width: 180, height: 180, borderRadius: 90, borderWidth: 1, borderColor: '#FFFFFF33' }} />
        <Icon name={slide.icon} size={68} color="#FFFFFF" />
      </View>
      <Text variant="overline" tone="brandText" center>{t('allInOne')}</Text>
      <Text variant="title1" center accessibilityRole="header">{t(slide.title)}</Text>
      <Text tone="muted" center>{t(slide.text)}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
        {SLIDES.map((s, i) => (
          <Pressable key={s.title} accessibilityRole="button" accessibilityLabel={`${t('slide')} ${i + 1}`} accessibilityState={{ selected: i === index }}
            onPress={() => setIndex(i)} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ width: i === index ? 24 : 8, height: 8, borderRadius: 4, backgroundColor: i === index ? colors.brand : colors.muted }} />
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
