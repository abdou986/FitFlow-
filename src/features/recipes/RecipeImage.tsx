import { useState } from 'react';
import { Image, View } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import { radius } from '@/theme/tokens';

/** Shows a placeholder, never a broken image, when offline or missing. */
export function RecipeImage({ uri, title, height }: { uri: string | null; title: string; height: number }) {
  const [failed, setFailed] = useState(false);
  if (!uri || failed) {
    return (
      <View style={{ height, borderRadius: radius.lg, backgroundColor: '#6E370D', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="chef" size={40} color="#FFE3C7" />
      </View>
    );
  }
  return <Image source={{ uri }} accessibilityLabel={title} onError={() => setFailed(true)} style={{ width: '100%', height, borderRadius: radius.lg }} />;
}
