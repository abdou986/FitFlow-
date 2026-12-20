export const ADULT_AGE = 18;

/** Accepts DD/MM/YYYY and returns YYYY-MM-DD, or null if the date is impossible or in the future. */
export function parseBirthDate(input: string, today = new Date()): string | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(input.trim());
  if (!m) return null;
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(y, mo - 1, d);
  const exists = date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d;
  if (!exists || y < 1900 || date > today) return null;
  return `${m[3]}-${m[2]}-${m[1]}`;
}

export function ageOn(birthDate: string, today = new Date()): number {
  const [y = 0, m = 1, d = 1] = birthDate.split('-').map(Number);
  const beforeBirthday =
    today.getMonth() + 1 < m || (today.getMonth() + 1 === m && today.getDate() < d);
  return today.getFullYear() - y - (beforeBirthday ? 1 : 0);
}

/** Unknown age is treated as a minor: the safe default. */
export function isAdult(birthDate: string | null | undefined, today = new Date()): boolean {
  return !!birthDate && ageOn(birthDate, today) >= ADULT_AGE;
}
