import { impactAsync, ImpactFeedbackStyle, notificationAsync, NotificationFeedbackType } from 'expo-haptics';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import type { ConfigVariant } from '@/content/types';
import { cluster } from '@/engine/diagram';
import { Button } from '@/ui/Button';
import { Diagram } from '@/ui/Diagram';
import { colors, fonts, radius, spacing } from '@/ui/theme';
import { useWide } from '@/ui/useWide';

/** Real configuration next to what it does: pick an option and both change together. */
export function ConfigDemo({ variants }: { variants: ConfigVariant[] }) {
  const wide = useWide();
  const [chosen, setChosen] = useState(0);
  const { code, mark, drawing } = variants[chosen];
  const diagram = cluster(drawing);

  const choose = (index: number) => {
    const overloaded = cluster(variants[index].drawing).layers.at(-1)?.some((node) => (node.load ?? 0) > 1);
    if (overloaded) notificationAsync(NotificationFeedbackType.Warning);
    else impactAsync(ImpactFeedbackStyle.Light);
    setChosen(index);
  };

  return (
    <View style={[styles.demo, wide ? styles.wide : styles.grow]}>
      <View style={[styles.stage, wide ? styles.half : styles.hero]}>
        <Diagram diagram={diagram} description={code.join(' ')} />
      </View>
      <View style={[styles.side, wide && styles.half]}>
        <View style={styles.code}>
          {code.map((line, i) => (
            // The key replays the fade only on lines that changed.
            <Animated.View key={`${i}-${line}`} entering={FadeIn.duration(450)} style={[styles.line, i === mark && styles.marked]}>
              <Text style={[styles.mono, i === mark && { color: colors.ink }]}>{line}</Text>
            </Animated.View>
          ))}
        </View>
        <View style={styles.row}>
          {variants.map((variant, i) => (
            <View key={variant.label} style={styles.option}>
              <Button variant={i === chosen ? 'primary' : 'secondary'} label={variant.label} onPress={() => choose(i)} />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  demo: { gap: spacing.md, width: '100%' },
  wide: { flexDirection: 'row', alignItems: 'center', gap: 48 },
  half: { flex: 1 },
  grow: { flexGrow: 1 },
  hero: { flexGrow: 1, justifyContent: 'center' },
  stage: { width: '100%', maxWidth: 320, alignSelf: 'center' },
  side: { gap: spacing.sm },
  code: { padding: spacing.sm, borderRadius: 16, borderWidth: 1, borderColor: colors.raised, backgroundColor: '#16161e' },
  line: { paddingHorizontal: spacing.sm, borderRadius: radius.pill },
  marked: { backgroundColor: colors.raised },
  mono: { fontFamily: fonts.mono, fontSize: 13, lineHeight: 21, color: colors.muted },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  option: { flexGrow: 1 },
});
