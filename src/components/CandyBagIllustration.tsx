import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, withDelay } from 'react-native-reanimated';

const CANDY_EMOJIS = ['🍬', '🍭', '⭐', '✨', '💫', '🍡', '🍩'];

interface Props {
  vibeColor: string;
  secondaryColor: string;
  candyCount: number;
  filledCount: number;
}

export default function CandyBagIllustration({ vibeColor, secondaryColor, candyCount, filledCount }: Props) {
  const bagScale = useSharedValue(0.8);
  const bagOpacity = useSharedValue(0);
  const fillProgress = useSharedValue(0);

  useEffect(() => {
    bagOpacity.value = withTiming(1, { duration: 400 });
    bagScale.value = withSpring(1, { damping: 12 });
    fillProgress.value = withTiming(filledCount / candyCount, { duration: 800 });
  }, [filledCount, candyCount]);

  const bagStyle = useAnimatedStyle(() => ({ transform: [{ scale: bagScale.value }], opacity: bagOpacity.value }));
  const fillStyle = useAnimatedStyle(() => ({ height: `${fillProgress.value * 100}%` as any }));

  return (
    <Animated.View style={[styles.container, bagStyle]}>
      <View style={[styles.bag, { borderColor: vibeColor }]}>
        <Animated.View style={[styles.fill, fillStyle, { backgroundColor: vibeColor + '55' }]} />
        <View style={styles.candiesInside}>
          {Array.from({ length: Math.min(filledCount, 6) }).map((_, i) => (
            <CandyEmoji key={i} emoji={CANDY_EMOJIS[i % CANDY_EMOJIS.length]} delay={i * 120} />
          ))}
        </View>
        <View style={[styles.tie, { backgroundColor: secondaryColor }]} />
        <Text style={styles.knotEmoji}>🎀</Text>
      </View>
    </Animated.View>
  );
}

function CandyEmoji({ emoji, delay }: { emoji: string; delay: number }) {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withDelay(delay, withSpring(1, { damping: 8 }));
    opacity.value = withDelay(delay, withTiming(1, { duration: 200 }));
  }, []);

  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }], opacity: opacity.value }));
  return <Animated.Text style={[styles.candyEmoji, style]}>{emoji}</Animated.Text>;
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', marginVertical: 8 },
  bag: { width: 100, height: 120, borderRadius: 20, borderWidth: 3, borderTopLeftRadius: 8, borderTopRightRadius: 8, overflow: 'hidden', backgroundColor: '#1A1A1A', alignItems: 'center', justifyContent: 'flex-end' },
  fill: { position: 'absolute', bottom: 0, left: 0, right: 0, borderBottomLeftRadius: 17, borderBottomRightRadius: 17 },
  candiesInside: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', padding: 4, gap: 2, zIndex: 1 },
  candyEmoji: { fontSize: 18 },
  tie: { width: 20, height: 6, borderRadius: 3, marginTop: 4 },
  knotEmoji: { fontSize: 24, marginTop: -4 },
});
