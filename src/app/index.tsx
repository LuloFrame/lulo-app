import { Link, Stack } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LessonList } from '@/features/lessons/LessonList';
import { ProfileHeader } from '@/features/profile/ProfileHeader';
import { colors, spacing, text } from '@/ui/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <Stack.Screen options={{ title: 'Lulo', headerShown: false }} />
      <ScrollView contentContainerStyle={styles.content}>
        <ProfileHeader />
        <LessonList />
        {__DEV__ && (
          <Link href="/design-system" style={{ ...text.label, color: colors.accent }}>
            VER SISTEMA DE DISEÑO
          </Link>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: spacing.md, gap: spacing.lg },
});
