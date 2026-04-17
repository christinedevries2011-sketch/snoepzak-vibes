import React, { useCallback } from 'react';
import { Pressable, Text, StyleSheet, View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import type { Vibe } from '../types';
import { useAppStore } from '../store';

const { width } = Dimensions.get('window');
const TILE_SIZE = (width - 48) / 2;

interface Props {
  vibe: Vibe;
  onPress: (vibe: Vibe) => void;
}

export default function VibeTile({ vibe, onPress }: Props) {
  const language = useAppStore((s) => s.language);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = useCallback(() => {
    scale.value = withSequence(
      withSpring(0.92, { damping: 10 }),
      withSpring(1.05, { damping: 8 }),
      withSpring(1, { damping: 12 })
    );
    setTimeout(() => onPress(vibe), 200);
  }, [vibe, onPress]);

  const name = language === 'nl' ? vibe.name_nl : vibe.name_en;
  const tagline = language === 'nl' ? vibe.tagline_nl : vibe.tagline_en;

  return (
    <Pressable onPress={handlePress} style={styles.pressable}>
      <Animated.View
        style={[
          styles.tile,
          { backgroundColor: vibe.color_primary, width: TILE_SIZE, height: TILE_SIZE },
          animatedStyle,
        ]}
      >
        <View style={[styles.gloss, { backgroundColor: vibe.color_secondary + '30' }]} />
        <Text style={styles.emoji}>{vibe.emoji}</Text>
        <Text style={[styles.name, { color: vibe.color_text }]} numberOfLines={1}>{name}</Text>
        <Text style={[styles.tagline, { color: vibe.color_text + 'BB' }]} numberOfLines={2}>{tagline}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: { margin: 6 },
  tile: {
    borderRadius: 24,
    padding: 16,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  gloss: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  emoji: { fontSize: 36, marginBottom: 6 },
  name: { fontFamily: 'Poppins_700Bold', fontSize: 16, lineHeight: 20 },
  tagline: { fontFamily: 'Poppins_400Regular', fontSize: 11, lineHeight: 14, marginTop: 2 },
});
