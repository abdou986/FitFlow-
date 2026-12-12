import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { DEFAULT_PROFILE } from '@/data/mockFitTrack';
import { calculateDailyTargets, Goal } from '@/lib/nutrition';

const GOALS: { id: Goal; label: string }[] = [
  { id: 'lose', label: 'Perte (-15%)' },
  { id: 'maintain', label: 'Maintien' },
  { id: 'gain', label: 'Prise (+12%)' },
];

export default function ProfileScreen() {
  const [weightKg, setWeightKg] = useState<number>(DEFAULT_PROFILE.weightKg);
  const [goal, setGoal] = useState<Goal>(DEFAULT_PROFILE.goal);

  const plan = useMemo(
    () =>
      calculateDailyTargets({
        ...DEFAULT_PROFILE,
        weightKg,
        goal,
      }),
    [weightKg, goal]
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ThemedText type="title">Profil & Objectif</ThemedText>

          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="smallBold">Poids actuel</ThemedText>
            <View style={styles.weightRow}>
              <Pressable
                style={styles.stepBtn}
                onPress={() => setWeightKg((w) => Math.max(40, w - 1))}
              >
                <ThemedText type="smallBold">-1 kg</ThemedText>
              </Pressable>
              <ThemedText type="title" style={styles.tabular}>
                {weightKg} kg
              </ThemedText>
              <Pressable
                style={styles.stepBtn}
                onPress={() => setWeightKg((w) => Math.min(180, w + 1))}
              >
                <ThemedText type="smallBold">+1 kg</ThemedText>
              </Pressable>
            </View>
          </ThemedView>

          <ThemedText type="subtitle">Objectif calorique</ThemedText>
          <View style={styles.goalsRow}>
            {GOALS.map((item) => {
              const selected = goal === item.id;
              return (
                <Pressable
                  key={item.id}
                  style={[styles.goalBtn, selected && styles.goalBtnActive]}
                  onPress={() => setGoal(item.id)}
                >
                  <ThemedText
                    type="smallBold"
                    style={selected ? styles.whiteText : undefined}
                  >
                    {item.label}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.summaryCard}>
            <ThemedText type="smallBold" style={styles.whiteText}>
              Plan recalculé automatiquement
            </ThemedText>
            <ThemedText type="title" style={[styles.whiteText, styles.tabular]}>
              {plan.calories} kcal / jour
            </ThemedText>
            <ThemedText type="small" style={[styles.softGreenText, styles.tabular]}>
              BMR : {plan.bmr} kcal • TDEE : {plan.tdee} kcal
            </ThemedText>
            <ThemedText type="small" style={[styles.softGreenText, styles.tabular]}>
              Cibles : {plan.proteinGrams}g protéines • {plan.carbsGrams}g glucides • {plan.fatGrams}g lipides
            </ThemedText>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: 'row', justifyContent: 'center' },
  safeArea: { flex: 1, maxWidth: MaxContentWidth },
  scrollContent: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.four,
    gap: Spacing.three,
  },
  card: {
    padding: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.three,
  },
  weightRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepBtn: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(120, 120, 120, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalsRow: { flexDirection: 'row', gap: 8 },
  goalBtn: {
    flex: 1,
    minHeight: 44,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(120, 120, 120, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalBtnActive: { backgroundColor: '#15803D' },
  summaryCard: {
    padding: Spacing.four,
    borderRadius: Spacing.four,
    backgroundColor: '#14532D',
    gap: 6,
  },
  whiteText: { color: '#FFFFFF' },
  softGreenText: { color: '#DCFCE7' },
  tabular: { fontVariant: ['tabular-nums'] },
});