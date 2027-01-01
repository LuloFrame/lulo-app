import { Link, router, Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { sections } from '@/content';
import { dateKey } from '@/engine/progress';
import { useProgress } from '@/lib/progress';
import { TopicList } from '@/features/lessons/TopicList';
import { DailyCard } from '@/features/profile/DailyCard';
import { MasteryCard } from '@/features/profile/MasteryCard';
import { ProfileHeader } from '@/features/profile/ProfileHeader';
import { StreakCard } from '@/features/profile/StreakCard';
import { colors, spacing, text } from '@/ui/theme';
import { useWide, WIDE_WIDTH } from '@/ui/useWide';

export default function HomeScreen() {
  const wide = useWide();
  const progress = useProgress();
  const done = progress.sections;
  const today = dateKey(new Date());
  // Questions whose review day has arrived.
  const due = Object.values(progress.reviews ?? {}).filter((review) => review.due <= today).length;
  const ready = sections.filter((section) => section.status === 'ready');
  const next = ready.find((section) => !done[section.id]) ?? ready[0];
  return (
    <SafeAreaView style={styles.screen}>
      <Stack.Screen options={{ title: 'Lulo', headerShown: false }} />
      <ScrollView contentContainerStyle={[styles.content, wide && styles.wide]}>
        {/* Two columns on a computer: your progress on the left, what to learn on the right. */}
        <View style={[styles.column, wide && styles.side]}>
          <ProfileHeader />
          <DailyCard due={due} onStart={() => router.push('/daily')} />
          <StreakCard onPressToday={() => router.push(`/lesson/${next.id}`)} />
          <MasteryCard />
        </View>
        <View style={[styles.column, wide && styles.main]}>
          <Text style={text.label}>TEMAS</Text>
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  // Keeps the phone layout on wide screens (tablet and web).
  content: { width: '100%', maxWidth: 430, alignSelf: 'center', padding: spacing.md, gap: spacing.lg },
  wide: { maxWidth: WIDE_WIDTH, flexDirection: 'row', alignItems: 'flex-start', paddingTop: spacing.lg },
  column: { gap: spacing.lg },
  side: { width: 400 },
  main: { flex: 1 },
});
