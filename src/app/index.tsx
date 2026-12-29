import { Link, Stack } from 'expo-router';

import { LessonList } from '@/features/lessons/LessonList';
import { colors, spacing, text } from '@/ui/theme';

export default function HomeScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Lulo' }} />
      <LessonList />
      {__DEV__ && (
        <Link href="/design-system" style={{ ...text.label, color: colors.accent, padding: spacing.lg }}>
          VER SISTEMA DE DISEÑO
        </Link>
      )}
    </>
  );
}
