import Svg, { Path } from "react-native-svg";

const PATHS = {
  translate: "M4 5h9M8.500 3v2M11 5c-.8 4-3.200 7-6.500 8.500M6 8.500c1 2.200 3 4 5.500 5M12.500 21l4.500-10 4.500 10M14 18h6",
  book: "M5 4.500A1.500 1.500 0 0 1 6.500 3H19v15H6.500A1.500 1.500 0 0 0 5 19.500zM5 19.500A1.500 1.500 0 0 0 6.500 21H19M9 7.500h6",
  talk: "M20 11.500a7.500 7.500 0 0 1-7.500 7.500c-1.300 0-2.500-.3-3.600-.9L4 19.500l1.400-4.400A7.500 7.500 0 1 1 20 11.500z",
  star: "m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.500 4.500",
  close: "M6 6l12 12M18 6 6 18",
  swap: "M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  done: "m5 13 4 4L19 7",
  share: "M12 15V4m-4 4 4-4 4 4M5 13v6h14v-6",
  back: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  settings: "M4 7h9M17 7h3M15 5v4M4 17h3M11 17h9M9 15v4",
  keys: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M8 14h8",
  play: "M8 5.500v13l10.500-6.500z",
  stop: "M7 7h10v10H7z",
  practice: "M4 9l8-4 8 4-8 4zM8 11.500V16c2.500 1.800 5.500 1.800 8 0v-4.500M20 9v5",
} as const;
export type IconName = keyof typeof PATHS;

export function Icon({ name, color, size = 24, filled = false }: { name: IconName; color: string; size?: number; filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d={PATHS[name]} stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" fill={filled ? color : "none"} />
    </Svg>
  );
}
