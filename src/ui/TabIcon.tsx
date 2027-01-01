import type { ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const PATHS = {
  home: 'M4 11l8-7 8 7M6 10v10h4v-6h4v6h4V10',
  practice: 'M13 3L5 13.5h6L10 21l9-11h-6z',
  stamps: 'M5 4h14v16H5zM9 8h6v8H9z',
  profile: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-4 3.6-6 8-6s8 2 8 6',
} as const;

export function TabIcon({ name, color }: { name: keyof typeof PATHS; color: ColorValue }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24">
      <Path d={PATHS[name]} fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
