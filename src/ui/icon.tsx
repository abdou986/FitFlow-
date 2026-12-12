import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import type { ColorValue } from 'react-native';

/**
 * App icon names mapped to SF Symbols (iOS) and Material Symbols (Android, web).
 * Screens use these semantic names, never platform symbol names.
 */
const ICONS = {
  home: { ios: 'house', android: 'home', web: 'home' },
  workouts: { ios: 'dumbbell', android: 'fitness_center', web: 'fitness_center' },
  recipes: { ios: 'fork.knife', android: 'restaurant_menu', web: 'restaurant_menu' },
  profile: { ios: 'person', android: 'person', web: 'person' },
  add: { ios: 'plus', android: 'add', web: 'add' },
  back: { ios: 'chevron.left', android: 'chevron_left', web: 'chevron_left' },
  forward: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  close: { ios: 'xmark', android: 'close', web: 'close' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  time: { ios: 'clock', android: 'schedule', web: 'schedule' },
  calories: { ios: 'flame', android: 'local_fire_department', web: 'local_fire_department' },
  check: { ios: 'checkmark', android: 'check', web: 'check' },
  settings: { ios: 'gearshape', android: 'settings', web: 'settings' },
  history: { ios: 'clock.arrow.circlepath', android: 'history', web: 'history' },
  library: { ios: 'book', android: 'menu_book', web: 'menu_book' },
} satisfies Record<string, SymbolViewProps['name']>;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 22,
  color,
}: {
  name: IconName;
  size?: number;
  color: ColorValue;
}) {
  return (
    <SymbolView
      name={ICONS[name]}
      size={size}
      tintColor={color}
      accessible={false}
      importantForAccessibility="no"
    />
  );
}