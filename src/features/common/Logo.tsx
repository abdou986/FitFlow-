import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Text } from '@/components/ui/Text';

/** Working name: FitFlow vs FitTrack is still open. Change it here and in app.json. */
export const APP_NAME = 'FitFlow';

export function Logo({ compact, light }: { compact?: boolean; light?: boolean }) {
  const size = compact ? 38 : 54;
  return (
    <View accessible accessibilityLabel={APP_NAME} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <View style={{ width: size, height: size, borderRadius: size / 3.2, backgroundColor: '#22C55E', alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={size * 0.65} height={size * 0.65} viewBox="0 0 34 34">
          <Path d="M7 17h5l3-7 5 15 3-8h5" fill="none" stroke="#08220F" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>
      </View>
      <Text variant={compact ? 'title3' : 'title1'} style={light ? { color: '#FFFFFF' } : undefined}>{APP_NAME}</Text>
    </View>
  );
}
