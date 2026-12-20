import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useTheme } from '@/theme/useTheme';

const c = (cx: number, cy: number, r: number) => <Circle key={`${cx}-${r}`} cx={cx} cy={cy} r={r} />;
const p = (d: string) => <Path key={d} d={d} />;
const r = (x: number, y: number, w: number, h: number) => <Rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={3} />;

/** Artwork taken from the Figma Make icon set. */
const ICONS = {
  home: [p('m3 11 9-8 9 8'), p('M5 10v10h14V10'), p('M9 20v-6h6v6')],
  dumbbell: [p('M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12')],
  chef: [p('M6 13a4 4 0 0 1 1-7 5 5 0 0 1 10 0 4 4 0 0 1 1 7'), p('M6 13v7h12v-7M9 17h6')],
  user: [c(12, 8, 4), p('M4 21a8 8 0 0 1 16 0')],
  plus: [p('M12 5v14M5 12h14')],
  minus: [p('M5 12h14')],
  back: [p('m15 18-6-6 6-6')],
  forward: [p('m9 18 6-6-6-6')],
  calendar: [r(3, 5, 18, 16), p('M8 3v4M16 3v4M3 10h18')],
  search: [c(11, 11, 7), p('m20 20-4-4')],
  fire: [p('M12 22c4 0 7-3 7-7 0-3-2-6-5-9 0 3-2 4-3 5 0-3-1-5-3-8-1 5-4 7-4 12 0 4 4 7 8 7Z')],
  check: [p('m5 12 4 4L19 6')],
  settings: [c(12, 12, 3), p('M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2')],
  eye: [p('M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z'), c(12, 12, 2.5)],
  mail: [r(3, 5, 18, 14), p('m4 7 8 6 8-6')],
  lock: [r(5, 10, 14, 11), p('M8 10V7a4 4 0 0 1 8 0v3')],
  trash: [p('M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6')],
  download: [p('M12 3v12m-5-5 5 5 5-5'), p('M5 20h14')],
  target: [c(12, 12, 9), c(12, 12, 5), c(12, 12, 1)],
  close: [p('m6 6 12 12M18 6 6 18')],
  wifi: [p('M5 12a10 10 0 0 1 14 0M8 15a6 6 0 0 1 8 0M11 18a2 2 0 0 1 2 0')],
  moon: [p('M20 15.5A8 8 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z')],
  apple: [p('M12 7c1-2 3-2 3-4-2 0-4 1-4 3'), p('M17 13c0-3 3-4 3-4-2-3-5-2-7-1-2-1-5-2-7 1-4 6 2 13 5 13 2 0 2-1 4-1s2 1 4 1c2-1 4-4 5-7-2-1-3-2-3-4')],
  scale: [p('M4 7h16l-2 14H6Z'), p('M9 11a3 3 0 0 1 6 0')],
  ruler: [p('m4 17 13-13 3 3L7 20Z'), p('m14 7 3 3M11 10l2 2M8 13l3 3')],
};
export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 22, color }: { name: IconName; size?: number; color?: string }) {
  const { colors } = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color ?? colors.text}
      strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </Svg>
  );
}
