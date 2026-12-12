import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { DEFAULT_PROFILE, INITIAL_MEALS, MealEntry } from '@/data/mockFitTrack';
import { calculateDailyTargets } from '@/lib/nutrition';

const QUICK_ADD_ITEMS: Omit<MealEntry, 'id'>[] = [
  {
    meal: 'Dîner',
    name: 'Cabillaud vapeur & pommes de terre',
    portionLabel: '350 g',
    calories: 410,
    protein: 39,
    carbs: 46,
    fat: 6,
  },
  {
    meal: 'Collation',
    name: 'Pomme & beurre de cacahuète',
    portionLabel: '160 g',
    calories: 190,
    protein: 5,
    carbs: 22,
    fat: 9,
  },
];

export default function TodayScreen() {
  const [meals, setMeals] = useState<MealEntry[]>(INITIAL_MEALS);
  const [waterGlasses, setWaterGlasses] = useState<number>(4);

  const targets = useMemo(() => calculateDailyTargets(DEFAULT_PROFILE), []);

  const totals = useMemo(() => {
    return meals.reduce(
      (acc, item) => ({
        calories: acc.calories + item.calories,
        protein: acc.protein + item.protein,
        carbs: acc.carbs + item.carbs,
        fat: acc.fat + item.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [meals]);

  const remainingCalories = targets.calories - totals.calories;

  const handleQuickAdd = (template: Omit<MealEntry, 'id'>) => {
    setMeals((prev) => [
      ...prev,
      { ...template, id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* En-tête avec logo */}
          <View style={styles.header}>
            <ThemedText type="small" style={styles.eyebrow}>
              AUJOURD’HUI • {DEFAULT_PROFILE.name.toUpperCase()}
            </ThemedText>
            <View style={styles.brandRow}>
              <Image
                source={require('../../../assets/FlowFit.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="Logo FitFlow"
              />
              <ThemedText type="title">FitFlow</ThemedText>
            </View>
          </View>

          {/* Carte résumé calories & macros */}
          <View style={styles.heroCard}>
            <View style={styles.calorieRow}>
              <View>
                <ThemedText type="title" style={[styles.whiteText, styles.tabular]}>
                  {totals.calories}
                </ThemedText>
                <ThemedText type="small" style={[styles.softGreenText, styles.tabular]}>
                  kcal consommées / {targets.calories} kcal
                </ThemedText>
              </View>
              <View style={styles.remainingBadge}>
                <ThemedText type="smallBold" style={[styles.whiteText, styles.tabular]}>
                  {remainingCalories >= 0
                    ? `${remainingCalories} kcal restantes`
                    : `${Math.abs(remainingCalories)} kcal au-dessus`}
                </ThemedText>
              </View>
            </View>

            <View style={styles.macrosRow}>
              <View style={styles.macroBox}>
                <ThemedText type="smallBold" style={[styles.whiteText, styles.tabular]}>
                  {totals.protein}g / {targets.proteinGrams}g
                </ThemedText>
                <ThemedText type="small" style={styles.softGreenText}>
                  Protéines
                </ThemedText>
              </View>
              <View style={styles.macroBox}>
                <ThemedText type="smallBold" style={[styles.whiteText, styles.tabular]}>
                  {totals.carbs}g / {targets.carbsGrams}g
                </ThemedText>
                <ThemedText type="small" style={styles.softGreenText}>
                  Glucides
                </ThemedText>
              </View>
              <View style={styles.macroBox}>
                <ThemedText type="smallBold" style={[styles.whiteText, styles.tabular]}>
                  {totals.fat}g / {targets.fatGrams}g
                </ThemedText>
                <ThemedText type="small" style={styles.softGreenText}>
                  Lipides
                </ThemedText>
              </View>
            </View>
          </View>

          {/* Hydratation */}
          <ThemedView type="backgroundElement" style={styles.card}>
            <View style={styles.flexOne}>
              <ThemedText type="smallBold">Hydratation</ThemedText>
              <ThemedText type="small" style={styles.tabular}>
                {waterGlasses}/8 verres ({waterGlasses * 250} ml)
              </ThemedText>
            </View>
            <View style={styles.rowGap}>
              <Pressable
                style={styles.touchBtnSecondary}
                onPress={() => setWaterGlasses((w) => Math.max(0, w - 1))}
                accessibilityLabel="Retirer un verre d'eau"
              >
                <ThemedText type="smallBold">-</ThemedText>
              </Pressable>
              <Pressable
                style={styles.touchBtnPrimary}
                onPress={() => setWaterGlasses((w) => Math.min(12, w + 1))}
                accessibilityLabel="Ajouter un verre d'eau"
              >
                <ThemedText type="smallBold" style={styles.whiteText}>
                  +1 verre
                </ThemedText>
              </Pressable>
            </View>
          </ThemedView>

          {/* Ajout rapide */}
          <ThemedText type="subtitle">Ajout rapide</ThemedText>
          <View style={styles.listGap}>
            {QUICK_ADD_ITEMS.map((item) => (
              <Pressable
                key={item.name}
                style={({ pressed }) => [
                  styles.quickAddCard,
                  { opacity: pressed ? 0.85 : 1 },
                ]}
                onPress={() => handleQuickAdd(item)}
              >
                <View style={styles.flexOne}>
                  <ThemedText type="smallBold" numberOfLines={1}>
                    {item.name}
                  </ThemedText>
                  <ThemedText type="small">
                    {item.meal} • {item.portionLabel}
                  </ThemedText>
                </View>
                <View style={styles.rowGap}>
                  <ThemedText type="smallBold" style={[styles.brandText, styles.tabular]}>
                    +{item.calories} kcal
                  </ThemedText>
                  <Ionicons name="add-circle-outline" size={22} color="#15803D" />
                </View>
              </Pressable>
            ))}
          </View>

          {/* Journal du jour */}
          <ThemedText type="subtitle">Journal du jour</ThemedText>
          <View style={styles.listGap}>
            {meals.map((entry) => (
              <ThemedView key={entry.id} type="backgroundElement" style={styles.card}>
                <View style={styles.flexOne}>
                  <ThemedText type="small" style={styles.brandText}>
                    {entry.meal} • {entry.portionLabel}
                  </ThemedText>
                  <ThemedText type="smallBold">{entry.name}</ThemedText>
                  <ThemedText type="small">
                    P {entry.protein}g • G {entry.carbs}g • L {entry.fat}g
                  </ThemedText>
                </View>
                <ThemedText type="smallBold" style={styles.tabular}>
                  {entry.calories} kcal
                </ThemedText>
              </ThemedView>
            ))}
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
  header: { gap: 4 },
  eyebrow: { opacity: 0.7, letterSpacing: 0.8 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logo: { width: 40, height: 40, borderRadius: 10 },
  heroCard: {
    padding: Spacing.four,
    borderRadius: Spacing.four,
    backgroundColor: '#14532D',
    gap: Spacing.three,
  },
  calorieRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  remainingBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  macrosRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  macroBox: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
    padding: 10,
    borderRadius: 12,
    gap: 2,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.four,
    gap: Spacing.two,
  },
  rowGap: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  touchBtnSecondary: {
    minHeight: 44,
    minWidth: 44,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(120, 120, 120, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  touchBtnPrimary: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#15803D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listGap: { gap: 8 },
  quickAddCard: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    backgroundColor: 'rgba(21, 128, 61, 0.12)',
    gap: 10,
  },
  flexOne: { flex: 1, gap: 2 },
  whiteText: { color: '#FFFFFF' },
  softGreenText: { color: '#DCFCE7' },
  brandText: { color: '#15803D' },
  tabular: { fontVariant: ['tabular-nums'] },
});