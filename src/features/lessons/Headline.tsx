import { StyleSheet, Text } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { colors, fonts } from '@/ui/theme';

/** The first sentence reads as the title; the rest follows, quieter. */
export function Headline({ body }: { body: string }) {
  const cut = body.search(/[.?!] /) + 1;
  const [first, rest] = cut > 0 ? [body.slice(0, cut), body.slice(cut + 1)] : [body, ''];
  return (
    <>
      <Animated.Text entering={FadeInDown.delay(80).duration(500)} style={[styles.first, first.length > 60 && styles.long]}>
        {first}
      </Animated.Text>
      {rest !== '' && (
        <Animated.View entering={FadeInDown.delay(220).duration(500)}>
          <Text style={styles.rest}>{rest}</Text>
        </Animated.View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  first: { fontFamily: fonts.semibold, fontSize: 28, lineHeight: 34, letterSpacing: -0.7, color: colors.ink },
  long: { fontSize: 23, lineHeight: 30, letterSpacing: -0.5 },
  rest: { fontFamily: fonts.medium, fontSize: 17, lineHeight: 25, letterSpacing: -0.2, color: colors.muted },
});
