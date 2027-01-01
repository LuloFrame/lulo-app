import { Link, router } from 'expo-router';
import { Text } from 'react-native';

import { ProfileHeader } from '@/features/profile/ProfileHeader';
import { ReminderCard } from '@/features/profile/ReminderCard';
import { StreakCard } from '@/features/profile/StreakCard';
import { Screen } from '@/ui/Screen';
import { colors, text } from '@/ui/theme';

export default function ProfileScreen() {
  return (
    <Screen>
      <Text style={text.title}>Perfil</Text>
      <ProfileHeader />
      <StreakCard onPressToday={() => router.push('/daily')} />
      <ReminderCard />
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
    </Screen>
  );
}
