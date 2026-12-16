import Storage from 'expo-sqlite/kv-store';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemePreference = 'system' | 'light' | 'dark';
export type Language = 'fr' | 'en';

interface PreferencesState {
  theme: ThemePreference;
  /** `null` follows the phone's language (French when it is neither French nor English). */
  language: Language | null;
  setTheme: (theme: ThemePreference) => void;
  setLanguage: (language: Language | null) => void;
}

export const usePreferences = create<PreferencesState>()(
  persist(
    (set) => ({
      theme: 'system',
      language: null,
      setTheme: (theme) => set({ theme }),
      setLanguage: (language) => set({ language }),
    }),
    {
      name: 'fittrack-preferences',
      storage: createJSONStorage(() => Storage),
      partialize: ({ theme, language }) => ({ theme, language }),
    },
  ),
);