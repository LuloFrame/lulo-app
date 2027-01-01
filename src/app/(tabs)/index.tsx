import { router } from 'expo-router';
import { Text } from 'react-native';

import { sections } from '@/content';
import { ContinueCard } from '@/features/lessons/ContinueCard';
import { TopicList } from '@/features/lessons/TopicList';
import { DailyCard } from '@/features/profile/DailyCard';
import { TopBar } from '@/features/profile/ProfileHeader';
import { Screen } from '@/ui/Screen';
import { text } from '@/ui/theme';

export default function HomeScreen() {
  return (
    <Screen>
      <TopBar />
      <ContinueCard sections={sections} onOpen={(id) => router.push(`/lesson/${id}`)} />
      <DailyCard onStart={() => router.push('/daily')} />
      <Text style={text.label}>TEMAS</Text>
      <TopicList />
    </Screen>
  );
}
