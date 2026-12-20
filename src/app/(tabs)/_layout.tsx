import { Tabs } from 'expo-router/js-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, type IconName } from '@/components/ui/Icon';
import { useI18n, type Key } from '@/i18n';
import { useTheme } from '@/theme/useTheme';

const TABS: [string, Key, IconName][] = [
  ['today', 'tabToday', 'home'], ['workouts', 'tabWorkouts', 'dumbbell'],
  ['recipes', 'tabRecipes', 'chef'], ['profile', 'tabProfile', 'user'],
];

export default function TabsLayout() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const inset = useSafeAreaInsets();
  return (
    <Tabs screenOptions={{
      headerShown: false, tabBarActiveTintColor: colors.brandText, tabBarInactiveTintColor: colors.muted,
      tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, height: 68 + inset.bottom, paddingTop: 6, paddingBottom: inset.bottom + 8 },
      tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
    }}>
      {TABS.map(([name, label, icon]) => (
        <Tabs.Screen key={name} name={name} options={{ title: t(label), tabBarIcon: ({ color }) => <Icon name={icon} color={String(color)} /> }} />
      ))}
    </Tabs>
  );
}
