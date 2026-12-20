export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const MIN_PASSWORD = 8;

/** Empty input → null (unknown). Accepts a decimal comma. Invalid → undefined. */
export function parseOptionalNumber(input: string): number | null | undefined {
  const s = input.trim().replace(',', '.');
  if (!s) return null;
  if (!/^\d+(\.\d+)?$/.test(s)) return undefined;
  return Number(s);
}
