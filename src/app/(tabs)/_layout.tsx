import { Tabs } from 'expo-router';

import { TabIcon } from '@/ui/TabIcon';
import { colors, fonts } from '@/ui/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.bg },
        tabBarStyle: { backgroundColor: colors.bg, borderTopColor: colors.raised },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 14 },
        tabBarIconStyle: { marginTop: -2 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Inicio', tabBarIcon: ({ color }) => <TabIcon name="home" color={color} /> }} />
      <Tabs.Screen name="practice" options={{ title: 'Práctica', tabBarIcon: ({ color }) => <TabIcon name="practice" color={color} /> }} />
      <Tabs.Screen name="stamps" options={{ title: 'Sellos', tabBarIcon: ({ color }) => <TabIcon name="stamps" color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil', tabBarIcon: ({ color }) => <TabIcon name="profile" color={color} /> }} />
    </Tabs>
  );
}
