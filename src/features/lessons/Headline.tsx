import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { colors, fonts } from '@/ui/theme';
import { useWide } from '@/ui/useWide';

/** Words between *asterisks* stand out. */
function marked(value: string) {
  return value.split('*').map((part, i) => (i % 2 ? <Text key={i} style={styles.key}>{part}</Text> : part));
}

/** The first sentence reads as the title; the rest follows, quieter. */
export function Headline({ body }: { body: string }) {
  const wide = useWide();
  const cut = body.search(/[.?!] /) + 1;
  const [first, rest] = cut > 0 ? [body.slice(0, cut), body.slice(cut + 1)] : [body, ''];
  return (
    <>
      <Animated.Text entering={FadeInDown.delay(80).duration(500)} style={[styles.first, wide && styles.firstWide]}>
        {marked(first)}
      </Animated.Text>
      {rest !== '' && (
        <Animated.View entering={FadeInDown.delay(220).duration(500)}>
          <Text style={[styles.rest, wide && styles.restWide]}>{marked(rest)}</Text>
        </Animated.View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  key: { color: colors.accent },
  first: { fontFamily: fonts.semibold, fontSize: 24, lineHeight: 31, letterSpacing: -0.5, color: colors.ink },
  firstWide: { fontSize: 30, lineHeight: 38 },
  rest: { fontFamily: fonts.medium, fontSize: 17, lineHeight: 26, letterSpacing: -0.2, color: colors.muted },
  restWide: { fontSize: 19, lineHeight: 29 },
});
