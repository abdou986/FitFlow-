import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { RECIPE_CATALOG, WORKOUT_CATALOG } from '@/data/mockFitTrack';

const CATEGORIES = ['Tous', 'Force', 'HIIT', 'Mobilité'] as const;

export default function ExploreScreen() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('Tous');
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const filteredWorkouts = useMemo(() => {
    if (selectedCategory === 'Tous') return WORKOUT_CATALOG;
    return WORKOUT_CATALOG.filter((w) => w.category === selectedCategory);
  }, [selectedCategory]);

  const toggleWorkout = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <ThemedText type="title">Séances & Recettes</ThemedText>

          <View style={styles.chipsRow}>
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <Pressable
                  key={category}
                  style={[styles.chip, active && styles.chipActive]}
                  onPress={() => setSelectedCategory(category)}
                >
                  <ThemedText
                    type="smallBold"
                    style={active ? styles.whiteText : undefined}
                  >
                    {category}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>

          <ThemedText type="subtitle">Entraînements</ThemedText>
          {filteredWorkouts.map((workout) => {
            const done = completedIds.includes(workout.id);
            return (
              <ThemedView key={workout.id} type="backgroundElement" style={styles.card}>
                <View style={styles.flexOne}>
                  <ThemedText type="smallBold">{workout.title}</ThemedText>
                  <ThemedText type="small" style={styles.tabular}>
                    {workout.category} • {workout.durationMin} min • {workout.setsCount} séries • {workout.calories} kcal
                  </ThemedText>
                </View>
                <Pressable
                  style={[styles.actionBtn, done && styles.actionBtnDone]}
                  onPress={() => toggleWorkout(workout.id)}
                >
                  <ThemedText type="smallBold" style={styles.whiteText}>
                    {done ? 'Fait ✓' : 'Valider'}
                  </ThemedText>
                </Pressable>
              </ThemedView>
            );
          })}

          <ThemedText type="subtitle">Idées recettes</ThemedText>
          {RECIPE_CATALOG.map((recipe) => (
            <ThemedView key={recipe.id} type="backgroundElement" style={styles.card}>
              <View style={styles.flexOne}>
                <ThemedText type="small" style={styles.brandText}>
                  {recipe.tag} • {recipe.prepTimeMin} min
                </ThemedText>
                <ThemedText type="smallBold">{recipe.title}</ThemedText>
                <ThemedText type="small">
                  P {recipe.protein}g • G {recipe.carbs}g • L {recipe.fat}g
                </ThemedText>
              </View>
              <ThemedText type="smallBold" style={styles.tabular}>
                {recipe.caloriesPerServing} kcal
              </ThemedText>
            </ThemedView>
          ))}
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
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(120, 120, 120, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: '#15803D' },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.four,
    gap: 10,
  },
  flexOne: { flex: 1, gap: 2 },
  actionBtn: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#15803D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBtnDone: { backgroundColor: '#14532D' },
  brandText: { color: '#15803D' },
  whiteText: { color: '#FFFFFF' },
  tabular: { fontVariant: ['tabular-nums'] },
});