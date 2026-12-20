import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold, useFonts } from '@expo-google-fonts/inter';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ToastHost } from '@/components/ui/Overlays';
import { Splash } from '@/features/common/Splash';
import { useStageRedirect } from '@/features/common/useStageRedirect';
import { useAppStore } from '@/stores/appStore';
import { useReducedMotion, useTheme } from '@/theme/useTheme';

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({ Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold });
  const hydrated = useAppStore((s) => s.hydrated);
  const signedIn = useAppStore((s) => !!s.session);
  const onboarded = useAppStore((s) => !!s.profile);
  const { colors, isDark } = useTheme();
  const reduced = useReducedMotion();
  const base = isDark ? DarkTheme : DefaultTheme;

  const ready = hydrated && (fontsLoaded || !!fontError);
  useStageRedirect(ready);

  // The splash hands off by itself once the session is restored.
  if (!ready) return <Splash />;

  return (
    <SafeAreaProvider>
      <ThemeProvider value={{ ...base, colors: { ...base.colors, background: colors.bg, card: colors.surface, text: colors.text, border: colors.border } }}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false, animation: reduced ? 'none' : 'default' }}>
          {/* Declared first: it is where a removed (guarded) screen falls back to. */}
          <Stack.Screen name="index" />
          <Stack.Protected guard={!signedIn}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
          <Stack.Protected guard={signedIn && !onboarded}>
            <Stack.Screen name="onboarding" />
          </Stack.Protected>
          <Stack.Protected guard={signedIn && onboarded}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="food/add" />
            <Stack.Screen name="food/[id]" />
            <Stack.Screen name="food/manual" />
            <Stack.Screen name="entry/[id]" options={{ presentation: 'transparentModal', animation: reduced ? 'none' : 'fade', contentStyle: { backgroundColor: 'transparent' } }} />
            <Stack.Screen name="profile-edit" />
            <Stack.Screen name="settings" />
            <Stack.Screen name="privacy" />
            <Stack.Screen name="program/[id]" />
            <Stack.Screen name="session/[id]" />
            <Stack.Screen name="exercises/index" />
            <Stack.Screen name="exercises/[id]" />
            <Stack.Screen name="workout/active" options={{ presentation: 'fullScreenModal', gestureEnabled: false }} />
            <Stack.Screen name="workout/summary/[id]" />
            <Stack.Screen name="history/index" />
            <Stack.Screen name="history/[id]" />
            <Stack.Screen name="recipes/[id]" />
            <Stack.Screen name="recipes/log/[id]" options={{ presentation: 'transparentModal', animation: reduced ? 'none' : 'fade', contentStyle: { backgroundColor: 'transparent' } }} />
            <Stack.Screen name="recipes/success" />
          </Stack.Protected>
        </Stack>
        <ToastHost />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
