import { View } from 'react-native';
import { Card } from './Card';
import { Text } from './Text';

export function StatStrip({ items, hero }: { items: { value: string; label: string }[]; hero?: boolean }) {
  return (
    <Card hero={hero} style={{ flexDirection: 'row' }}>
      {items.map((i) => (
        <View key={i.label} style={{ flex: 1, alignItems: 'center' }}>
          <Text variant="title3" tone={hero ? 'heroText' : 'text'} center>{i.value}</Text>
          <Text variant="caption" tone={hero ? 'heroMuted' : 'muted'} center>{i.label}</Text>
        </View>
      ))}
    </Card>
  );
}
