import { useCallback } from 'react';
import { useAppStore } from '@/stores/appStore';
import { en } from './en';
import { fr, type Key } from './fr';

export type { Key };

export function useI18n() {
  const lang = useAppStore((s) => s.language);
  const t = useCallback(
    (key: Key, vars: Record<string, string | number> = {}) =>
      (lang === 'fr' ? fr : en)[key].replace(/\{(\w+)\}/g, (_, v: string) => String(vars[v] ?? '')),
    [lang],
  );
  /** Formats a number, or says it is unavailable. */
  const num = useCallback(
    (v: number | null, digits = 0) =>
      v === null ? t('notAvailable') : v.toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB', { maximumFractionDigits: digits }),
    [lang, t],
  );
  return { t, num, lang };
}
