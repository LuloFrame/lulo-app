import { useWindowDimensions } from 'react-native';

export const WIDE_BREAKPOINT = 900;
export const WIDE_WIDTH = 960;

/** True on computers and tablets in landscape, where two columns fit. */
export function useWide(): boolean {
  return useWindowDimensions().width >= WIDE_BREAKPOINT;
}
