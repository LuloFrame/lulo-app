import { Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { cluster, type Diagram as Spec } from '@/engine/diagram';
import { Card } from '@/ui/Card';
import { Diagram } from '@/ui/Diagram';
import { spacing, text } from '@/ui/theme';

const architecture: Spec = {
  layers: [
    [{ id: 'users', kind: 'users', label: 'Usuarios' }],
    [
      { id: 'cdn', kind: 'cdn', label: 'CDN', detail: 'videos' },
      { id: 'lb', kind: 'balancer', label: 'Balanceador', detail: 'API' },
    ],
    [
      { id: 'a', kind: 'server', label: 'Catálogo', status: 'ok', load: 0.4 },
      { id: 'b', kind: 'server', label: 'Cuentas', status: 'ok', load: 0.3 },
      { id: 'c', kind: 'server', label: 'Pagos', status: 'ok', load: 0.2 },
    ],
    [
      { id: 'cache', kind: 'cache', label: 'Caché', detail: 'lo popular' },
      { id: 'db', kind: 'database', label: 'Principal', detail: 'escribe' },
      { id: 'replica', kind: 'database', label: 'Réplica', detail: 'lee' },
    ],
  ],
  links: [
    { from: 'users', to: 'cdn' },
    { from: 'users', to: 'lb' },
    { from: 'lb', to: 'a' },
    { from: 'lb', to: 'b' },
    { from: 'lb', to: 'c' },
    { from: 'a', to: 'cache' },
    { from: 'b', to: 'db' },
    { from: 'c', to: 'db' },
    { from: 'a', to: 'replica' },
    { from: 'db', to: 'replica' },
  ],
};

const samples = [
  { title: '1. Un solo servidor', diagram: cluster({ trafficRps: 300, capacityRps: 100, servers: 1 }) },
  { title: '2. Tres y un balanceador', diagram: cluster({ trafficRps: 270, capacityRps: 100, servers: 3 }) },
  { title: '3. Se cae uno', diagram: cluster({ trafficRps: 270, capacityRps: 100, servers: 3, down: [2] }) },
  { title: 'Una plataforma de video', diagram: architecture },
];

/** Sample screen to check diagrams. Linked from home in development only. */
export default function DiagramsScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Diagramas' }} />
      <ScrollView contentContainerStyle={styles.screen}>
        {samples.map(({ title, diagram }) => (
          <Card key={title}>
            <Text style={text.heading}>{title}</Text>
            <Diagram diagram={diagram} description={title} />
          </Card>
        ))}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { width: '100%', maxWidth: 430, alignSelf: 'center', padding: spacing.md, gap: spacing.md },
});
