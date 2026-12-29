import type { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/ui/Button';
import { colors, radius, spacing, text } from '@/ui/theme';

type Props = { title: string; visible: boolean; onClose: () => void; children: ReactNode };

export function Sheet({ title, visible, onClose, children }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} accessibilityLabel="Cerrar" onPress={onClose} />
      <SafeAreaView edges={['bottom']} style={styles.sheet}>
        <Text style={text.heading}>{title}</Text>
        {children}
        <Button label="Cerrar" variant="secondary" onPress={onClose} />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: {
    padding: spacing.lg,
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
  },
});
