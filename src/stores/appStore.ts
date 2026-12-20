import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { enqueue, newId } from '@/lib/diary';
import { todayKey } from '@/lib/dates';
import { DEMO_FOODS } from '@/services/fixtures/foods';
import { mockMealSync } from '@/services/mealSync';
import { emptyActivity, createActivityActions, type ActivityActions, type ActivityData } from './activitySlice';
import type { Consents, Language, MealEntry, MealType, Profile, Session, SyncOp, ThemeMode } from '@/types';

interface Data extends ActivityData {
  session: Session | null;
  ownerEmail: string | null;
  profile: Profile | null;
  consents: Consents;
  entries: MealEntry[];
  queue: SyncOp[];
}

interface AppState extends Data, ActivityActions {
  themeMode: ThemeMode;
  language: Language;
  simulateOffline: boolean;
  hydrated: boolean;
  syncFailed: boolean;
  signedIn(session: Session): void;
  signOut(): void;
  deleteLocalAccount(): void;
  completeOnboarding(profile: Profile, health: boolean): void;
  updateProfile(patch: Partial<Omit<Profile, 'birthDate'>>): void;
  setConsents(patch: Partial<Consents>): void;
  setThemeMode(mode: ThemeMode): void;
  setLanguage(language: Language): void;
  setSimulateOffline(value: boolean): void;
  addEntry(entry: Omit<MealEntry, 'id'>): void;
  updateEntry(id: string, grams: number): void;
  removeEntry(id: string): void;
  loadDemoDay(): void;
  flushQueue(): Promise<void>;
}

const empty: Data = {
  ...emptyActivity,
  session: null, ownerEmail: null, profile: null, entries: [], queue: [],
  consents: { termsAcceptedAt: null, health: false, analytics: false },
};

let flushing = false;

/** Note: AsyncStorage is not encrypted. Use secure storage for real tokens. */
export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...empty,
      ...createActivityActions<AppState>(set, get),
      themeMode: 'system',
      language: 'fr',
      simulateOffline: false,
      hydrated: false,
      syncFailed: false,

      // Another account on this device never sees the previous user's data.
      signedIn: (session) =>
        set((s) => (s.ownerEmail && s.ownerEmail !== session.email
          ? { ...empty, session, ownerEmail: session.email }
          : { session, ownerEmail: session.email })),
      signOut: () => set({ session: null }),
      deleteLocalAccount: () => set({ ...empty }),
      completeOnboarding: (profile, health) =>
        set((s) => ({ profile, consents: { ...s.consents, health } })),
      updateProfile: (patch) =>
        set((s) => (s.profile ? { profile: { ...s.profile, ...patch } } : {})),
      setConsents: (patch) => set((s) => ({ consents: { ...s.consents, ...patch } })),
      setThemeMode: (themeMode) => set({ themeMode }),
      setLanguage: (language) => set({ language }),
      setSimulateOffline: (simulateOffline) => {
        set({ simulateOffline });
        if (!simulateOffline) void get().flushQueue();
      },

      addEntry: (input) => {
        const entry = { ...input, id: newId() };
        set((s) => ({
          entries: [...s.entries, entry],
          queue: enqueue(s.queue, { opId: newId(), kind: 'create', entry }),
        }));
        void get().flushQueue();
      },
      updateEntry: (id, grams) => {
        const current = get().entries.find((e) => e.id === id);
        if (!current) return;
        const entry = { ...current, grams };
        set((s) => ({
          entries: s.entries.map((e) => (e.id === id ? entry : e)),
          queue: enqueue(s.queue, { opId: newId(), kind: 'update', entry }),
        }));
        void get().flushQueue();
      },
      removeEntry: (id) => {
        set((s) => ({
          entries: s.entries.filter((e) => e.id !== id),
          queue: enqueue(s.queue, { opId: newId(), kind: 'delete', entryId: id }),
        }));
        void get().flushQueue();
      },
      loadDemoDay: () => {
        const plan: [string, MealType, number][] = [
          ['oats', 'breakfast', 80], ['yogurt', 'breakfast', 150],
          ['chicken', 'lunch', 180], ['rice', 'lunch', 220], ['apple-almonds', 'snack', 150],
        ];
        for (const [id, meal, grams] of plan) {
          const f = DEMO_FOODS.find((x) => x.id === id);
          if (f) get().addEntry({ date: todayKey(), meal, name: f.name, grams, per100g: f.per100g, source: f.source });
        }
      },
      flushQueue: async () => {
        if (flushing || get().simulateOffline) return;
        flushing = true;
        set({ syncFailed: false });
        try {
          let op = get().queue[0];
          while (op && !get().simulateOffline) {
            await mockMealSync.push(op);
            const done = op.opId;
            set((s) => ({ queue: s.queue.filter((q) => q.opId !== done) }));
            op = get().queue[0];
          }
        } catch {
          set({ syncFailed: true });
        } finally {
          flushing = false;
        }
      },
    }),
    {
      name: 'fitflow',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ hydrated, syncFailed, ...rest }) => rest,
      onRehydrateStorage: () => () => {
        useAppStore.setState({ hydrated: true });
        void useAppStore.getState().flushQueue();
      },
    },
  ),
);
