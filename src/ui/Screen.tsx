import type { ReactNode } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { spacing } from '@/ui/theme';
import { useWide } from '@/ui/useWide';

/** A tab screen: one scrolling column, centered at reading width on a computer. */
export function Screen({ children }: { children: ReactNode }) {
  const wide = useWide();
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <ScrollView contentContainerStyle={[styles.content, wide && styles.wide]}>{children}</ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { width: '100%', maxWidth: 430, alignSelf: 'center', padding: spacing.md, gap: spacing.lg },
  wide: { maxWidth: 640, paddingTop: spacing.lg },
});
