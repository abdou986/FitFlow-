import type { Href } from 'expo-router';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { Text } from '@/ui/text';

type ProfileActionItem = {
  key: string;
  title: string;
  subtitle: string;
  href: Href;
};

const MUTED_LIGHT = '#A1A1AA';
const CARD_BG = '#141416';
const CARD_BORDER = '#27272A';

export default function Profile() {
  const { t, ready } = useTranslation();

  const safeT = (key: string, fallback: string) => {
    if (!ready) return fallback;
    const value = t(key);
    return typeof value === 'string' && value !== key ? value : fallback;
  };

  const actions: ProfileActionItem[] = [
    {
      key: 'editProfile',
      title: safeT('screens.editProfile', 'Profil et objectifs'),
      subtitle: safeT(
        'profile.editSubtitle',
        'Objectifs fitness, hydratation et informations personnelles'
      ),
      href: '/profile/edit' as Href,
    },
    {
      key: 'settings',
      title: safeT('screens.settings', 'Paramètres'),
      subtitle: safeT(
        'profile.settingsSubtitle',
        'Thème, langue et préférences de l’application'
      ),
      href: '/settings' as Href,
    },
  ];

  const metrics = [
    { label: safeT('profile.dailyGoal', 'Objectif / j'), value: '2 400 kcal' },
    { label: safeT('profile.hydrationGoal', 'Hydratation'), value: '2,5 L' },
    { label: safeT('profile.weeklySessions', 'Séances / sem.'), value: '4' },
  ];

  return (
    <SafeAreaView
      edges={['top']}
      style={styles.safeArea}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>ME</Text>
          </View>
          <View style={styles.headerText}>
            <Text style={styles.nameText}>Mehdi El Mahi</Text>
            <Text style={styles.mutedText}>
              {safeT('profile.tagline', 'Suivi entraînement, nutrition & hydratation')}
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          {metrics.map((item, idx) => (
            <View
              key={item.label}
              style={[
                styles.statCard,
                idx < metrics.length - 1 && styles.statCardSpacing,
              ]}
            >
              <Text style={styles.statValue}>{item.value}</Text>
              <Text style={styles.captionText}>{item.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          {actions.map((item, idx) => (
            <Pressable
              key={item.key}
              onPress={() => router.push(item.href)}
              style={({ pressed }) => [
                styles.actionCard,
                idx < actions.length - 1 && styles.actionCardSpacing,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.actionText}>
                <Text style={styles.actionTitle}>{item.title}</Text>
                <Text style={styles.captionText}>{item.subtitle}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 20,
    paddingBottom: 36,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: CARD_BG,
    borderWidth: 1,
    borderColor: CARD_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerText: {
    flex: 1,
  },
  nameText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  mutedText: {
    fontSize: 13,
    lineHeight: 18,
    color: MUTED_LIGHT,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    backgroundColor: CARD_BG,
    borderWidth: 1,
    borderColor: CARD_BORDER,
  },
  statCardSpacing: {
    marginRight: 10,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  captionText: {
    fontSize: 12,
    lineHeight: 16,
    color: MUTED_LIGHT,
  },
  section: {},
  actionCard: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: CARD_BG,
    borderWidth: 1,
    borderColor: CARD_BORDER,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionCardSpacing: {
    marginBottom: 12,
  },
  actionText: {
    flex: 1,
    marginRight: 12,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  chevron: {
    fontSize: 22,
    color: MUTED_LIGHT,
  },
  pressed: {
    opacity: 0.85,
  },
});