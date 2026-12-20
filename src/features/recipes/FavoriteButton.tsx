import { Pressable } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useI18n } from '@/i18n';
import { useAppStore } from '@/stores/appStore';

export function FavoriteButton({ id }: { id: string }) {
  const { t } = useI18n();
  const saved = useAppStore((s) => s.favorites.includes(id));
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: saved }} accessibilityLabel={t(saved ? 'unsaveRecipe' : 'saveRecipe')}
      onPress={() => useAppStore.getState().toggleFavorite(id)}
      style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFFFFFE6', alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={22} height={22} viewBox="0 0 24 24">
        <Path d="M20 5c-2-2-5-2-7 1l-1 1-1-1C9 3 6 3 4 5c-3 4 1 9 8 15 7-6 11-11 8-15Z" stroke="#29362E" strokeWidth={1.8}
          fill={saved ? '#BE185D' : 'none'} />
      </Svg>
    </Pressable>
  );
}
