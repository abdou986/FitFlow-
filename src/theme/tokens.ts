/** Palette from the Figma Make, with contrast fixes for text colors (WCAG AA). */
export const light = {
  bg: '#F4F6F5', surface: '#FFFFFF', surface2: '#F2F4F3', border: '#E4E9E6',
  text: '#142019', muted: '#56625B',
  brand: '#22C55E', brandText: '#15803D', brandSoft: '#DCFCE7', onBrand: '#07130B',
  hero: '#143A22', heroText: '#FFFFFF', heroMuted: '#B7CCBF', heroTrack: '#FFFFFF24',
  protein: '#3B82F6', carbs: '#F59E0B', fat: '#EC4899', goal: '#F97316',
  danger: '#B91C1C', dangerSoft: '#FEE2E2', warnBg: '#FFF3CD', warnText: '#6B5109',
  breakfastBg: '#FFF1E7', breakfast: '#C2410C', lunchBg: '#E7F0FF', lunch: '#1D4ED8',
  dinnerBg: '#EEEAFD', dinner: '#5B3BB0', snackBg: '#FCE7F3', snack: '#BE185D',
  backdrop: '#06110A99',
};
export type Colors = typeof light;

export const dark: Colors = {
  ...light,
  bg: '#0D1210', surface: '#171D19', surface2: '#212923', border: '#2C3630',
  text: '#F2F7F3', muted: '#9DACA2',
  brandText: '#4ADE80', brandSoft: '#153C23',
  danger: '#F87171', dangerSoft: '#3D1A1A', warnBg: '#3A2F0B', warnText: '#FCE29A',
  breakfastBg: '#3A2314', breakfast: '#FDBA74', lunchBg: '#172A4A', lunch: '#93C5FD',
  dinnerBg: '#261E45', dinner: '#C4B5FD', snackBg: '#3D1830', snack: '#F9A8D4',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 } as const;
export const radius = { sm: 8, md: 12, lg: 16, xl: 20, sheet: 24, pill: 999 } as const;
export const TOUCH = 48;

export const type = {
  display: { fontSize: 36, lineHeight: 42, fontWeight: '800' },
  title1: { fontSize: 28, lineHeight: 34, fontWeight: '800' },
  title2: { fontSize: 22, lineHeight: 28, fontWeight: '700' },
  title3: { fontSize: 17, lineHeight: 24, fontWeight: '700' },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '600' },
  sub: { fontSize: 13, lineHeight: 18, fontWeight: '500' },
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '500' },
  overline: { fontSize: 12, lineHeight: 16, fontWeight: '800' },
} as const;
