import type { Language } from '@/types';

const pad = (n: number) => String(n).padStart(2, '0');
export const toKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayKey = () => toKey(new Date());

export function addDays(key: string, delta: number): string {
  const [y = 0, m = 1, d = 1] = key.split('-').map(Number);
  return toKey(new Date(y, m - 1, d + delta));
}

export function formatDay(key: string, lang: Language): string {
  const [y = 0, m = 1, d = 1] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    weekday: 'short', day: 'numeric', month: 'long',
  });
}
