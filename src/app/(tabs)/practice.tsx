import { router } from 'expo-router';
import { Text } from 'react-native';

import { MasteryList } from '@/features/lessons/MasteryList';
import { DailyCard } from '@/features/profile/DailyCard';
import { Screen } from '@/ui/Screen';
import { text } from '@/ui/theme';

export default function PracticeScreen() {
  return (
    <Screen>
      <Text style={text.title}>Práctica</Text>
      <DailyCard onStart={() => router.push('/daily')} />
      <Text style={text.label}>LO QUE RECUERDAS</Text>
      <MasteryList />
    </Screen>
  );
}
