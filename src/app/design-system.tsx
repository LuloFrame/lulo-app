import { Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/ui/Button';
import { Card } from '@/ui/Card';
import { ProgressBar } from '@/ui/ProgressBar';
import { colors, spacing, text } from '@/ui/theme';

/** Sample screen to check the shared components. Linked from home in development only. */
export default function DesignSystemScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Diseño' }} />
      <ScrollView contentContainerStyle={styles.screen}>
        <View>
          <Text style={text.title}>Sistema de diseño,</Text>
          <Text style={[text.title, { color: colors.muted }]}>en Tokyo Night</Text>
        </View>
        <Card>
          <Text style={text.label}>RACHA ACTIVA · 42 DÍAS</Text>
          <Text style={text.heading}>Load balancer</Text>
          <Text style={text.body}>Qué pasa cuando cae un servidor.</Text>
          <ProgressBar value={0.75} />
          <ProgressBar value={1} color={colors.good} />
          <ProgressBar value={0.4} color={colors.warn} />
          <ProgressBar value={0.2} color={colors.bad} />
          <ProgressBar value={0.6} color={colors.mastery} />
        </Card>
        <Button label="Completar lección" onPress={() => {}} />
        <Button label="Ver evolución" variant="secondary" onPress={() => {}} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { padding: spacing.md, gap: spacing.lg },
});
