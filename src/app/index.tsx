import { Link, router, Stack } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { sections } from '@/content';
import { TopicList } from '@/features/lessons/TopicList';
import { MasteryCard } from '@/features/profile/MasteryCard';
import { ProfileHeader } from '@/features/profile/ProfileHeader';
import { StreakCard } from '@/features/profile/StreakCard';
import { colors, spacing, text } from '@/ui/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <Stack.Screen options={{ title: 'Lulo', headerShown: false }} />
      <ScrollView contentContainerStyle={styles.content}>
        <ProfileHeader />
        <StreakCard onPressToday={() => router.push(`/lesson/${sections[0].id}`)} />
        <MasteryCard />
        <TopicList />
        {__DEV__ && (
          <Link href="/diagrams" style={{ ...text.label, color: colors.accent }}>
            VER DIAGRAMAS
          </Link>
        )}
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
  // Keeps the phone layout on wide screens (tablet and web).
  content: { width: '100%', maxWidth: 430, alignSelf: 'center', padding: spacing.md, gap: spacing.lg },
});
