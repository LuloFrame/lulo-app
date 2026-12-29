import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fonts, radius, spacing } from '@/ui/theme';

type Props = { label: string; onPress: () => void; variant?: 'primary' | 'secondary' };

export function Button({ label, onPress, variant = 'primary' }: Props) {
  const primary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, primary ? styles.primary : styles.secondary, pressed && styles.pressed]}
    >
      <Text style={[styles.label, { color: primary ? colors.onAccent : colors.ink }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { paddingVertical: 12, paddingHorizontal: spacing.lg, borderRadius: radius.pill, alignItems: 'center' },
  primary: { backgroundColor: colors.accent },
  secondary: { backgroundColor: colors.raised },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
  label: { fontFamily: fonts.medium, fontSize: 14, textAlign: 'center' },
});
