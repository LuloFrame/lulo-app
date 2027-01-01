import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { Simulator as Scenario } from '@/content/types';
import { cluster } from '@/engine/diagram';
import { Button } from '@/ui/Button';
import { Diagram } from '@/ui/Diagram';
import { colors, spacing, text } from '@/ui/theme';
import { useWide } from '@/ui/useWide';

const MAX_SERVERS = 4;

export function Simulator({ scenario }: { scenario: Scenario }) {
  return scenario.sessions ? <Sessions scenario={scenario} /> : <Traffic scenario={scenario} />;
}

function Sessions({ scenario }: { scenario: Scenario }) {
  const wide = useWide();
  const { task, trafficRps, capacityRps, servers } = scenario;
  const [shared, setShared] = useState(false);
  const [message, color] = shared
    ? ['El servidor 2 la consulta: sigues dentro.', colors.good]
    : ['El servidor 2 no te conoce: te pide entrar otra vez.', colors.warn];
  const view = shared ? 'shared-session' : 'local-session';

  return (
    <View style={[styles.simulator, wide ? styles.wide : styles.grow]}>
      <View style={[styles.stage, wide ? styles.half : styles.hero]}>
        <Diagram diagram={cluster({ trafficRps, capacityRps, servers, view })} description={message} />
      </View>
      <View style={[styles.controls, wide && styles.half]}>
        <Text style={text.body}>{task}</Text>
        <Text accessibilityLiveRegion="polite" style={[text.heading, { color }]}>
          {message}
        </Text>
        <View style={styles.row}>
          {[false, true].map((option) => (
            <View key={String(option)} style={styles.toggle}>
              <Button
                variant={shared === option ? 'primary' : 'secondary'}
                label={option ? 'Compartida' : 'En el servidor'}
                onPress={() => setShared(option)}
              />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function Traffic({ scenario }: { scenario: Scenario }) {
  const wide = useWide();
  const { task, trafficRps, capacityRps, capacities } = scenario;
  const [weighted, setWeighted] = useState(false);
  const [servers, setServers] = useState(scenario.servers);
  const [down, setDown] = useState<number[]>([]);

  const healthy = servers - down.length;
  const drawing = cluster({ trafficRps, capacityRps, servers, down, capacities, weighted });
  const overloaded = drawing.layers.at(-1)?.some((node) => (node.load ?? 0) > 1);
  const [message, color] = capacities
    ? overloaded
      ? ['Los pequeños se ahogan y al grande le sobra.', colors.warn]
      : ['Cada uno recibe según su tamaño.', colors.good]
    : healthy === 0
      ? ['No queda ningún servidor: la app está caída.', colors.bad]
      : overloaded
        ? ['Saturado: llega más de lo que aguantan.', colors.warn]
        : down.length > 0
          ? ['Aguanta aun con un servidor caído.', colors.good]
          : ['Estable. Ahora apaga un servidor.', colors.good];

  const toggle = (index: number) =>
    setDown((current) => (current.includes(index) ? current.filter((i) => i !== index) : [...current, index]));

  return (
    <View style={[styles.simulator, wide ? styles.wide : styles.grow]}>
      <View style={[styles.stage, wide ? styles.half : styles.hero]}>
        <Diagram diagram={drawing} description={message} />
      </View>
      <View style={[styles.controls, wide && styles.half]}>
        <Text style={text.body}>{task}</Text>
        <Text accessibilityLiveRegion="polite" style={[text.heading, { color }]}>
          {message}
        </Text>
        {capacities ? (
          <View style={styles.row}>
            {[false, true].map((option) => (
              <View key={String(option)} style={styles.toggle}>
                <Button
                  variant={weighted === option ? 'primary' : 'secondary'}
                  label={option ? 'Con pesos' : 'Por turnos'}
                  onPress={() => setWeighted(option)}
                />
              </View>
            ))}
          </View>
        ) : (
          <>
            {servers < MAX_SERVERS && <Button label="Agregar servidor" onPress={() => setServers(servers + 1)} />}
            <View style={styles.row}>
              {Array.from({ length: servers }, (_, i) => (
                <View key={i} style={styles.toggle}>
                  <Button
                    variant="secondary"
                    label={`${down.includes(i) ? 'Encender' : 'Apagar'} ${i + 1}`}
                    onPress={() => toggle(i)}
                  />
                </View>
              ))}
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  simulator: { gap: spacing.md, width: '100%' },
  wide: { maxWidth: '100%', flexDirection: 'row', alignItems: 'center', gap: 48 },
  stage: { width: '100%' },
  grow: { flexGrow: 1 },
  hero: { flexGrow: 1, justifyContent: 'center' },
  controls: { gap: spacing.sm },
  half: { flex: 1, maxWidth: 440 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  toggle: { flexGrow: 1 },
});
