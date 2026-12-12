import { Stack, router, type Href } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, ListRow, Screen, Text, type ButtonVariant } from '@/ui';

export interface SkeletonLink {
  label: string;
  href: Href;
  /** `replace` for steps that should not be returned to with Back. */
  replace?: boolean;
}

export interface SkeletonAction {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
}

/**
 * Phase 1 placeholder: real route, real title, real navigation, no content yet.
 * Each feature phase replaces one of these with the designed screen.
 */
export function SkeletonScreen({
  title,
  headerless = false,
  links = [],
  actions = [],
}: {
  title: string;
  headerless?: boolean;
  links?: SkeletonLink[];
  actions?: SkeletonAction[];
}) {
  const { t } = useTranslation();

  return (
    <>
      {headerless ? null : <Stack.Screen options={{ title }} />}
      <Screen headerless={headerless}>
        {headerless ? (
          <Text variant="title1" accessibilityRole="header">
            {title}
          </Text>
        ) : null}
        <Text tone="secondary">{t('skeleton.note')}</Text>

        {links.length > 0 ? (
          <View>
            {links.map((link, i) => (
              <ListRow
                key={`${link.label}-${i}`}
                title={link.label}
                subtitle={t('skeleton.goTo')}
                position={
                  links.length === 1
                    ? 'single'
                    : i === 0
                      ? 'first'
                      : i === links.length - 1
                        ? 'last'
                        : 'middle'
                }
                onPress={() => (link.replace ? router.replace(link.href) : router.push(link.href))}
              />
            ))}
          </View>
        ) : null}

        {actions.map((action) => (
          <Button key={action.label} {...action} />
        ))}
      </Screen>
    </>
  );
}