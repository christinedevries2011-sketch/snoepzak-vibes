import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Linking } from 'react-native';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInRight } from 'react-native-reanimated';
import type { Candy } from '../types';
import { useAppStore } from '../store';

const FALLBACK_EMOJIS: Record<string, string> = {
  gummy_bears: '🐻', gummy_worms: '🪱', gummy_hearts: '❤️', gummy_frogs: '🐸',
  gummy_peaches: '🍑', gummy_cherries: '🍒', gummy_crocodiles: '🐊', gummy_teeth: '🦷',
  gummy_penguins: '🐧', cola_bottles: '🥤', sour_strips: '🌈', sour_bombs: '💣',
  foam_strawberries: '🍓', marshmallows: '☁️', marshmallow_pigs: '🐷', wine_gums: '🍇',
  liquorice: '🖤', liquorice_cats: '🐱', animal_mix: '🦁', candy_mix: '🍬',
  hard_candy_balls: '🔮', fruit_chews: '🍊', gum_balls: '🫧', default: '🍭',
};

interface Props {
  candy: Candy;
  index: number;
  vibeColor: string;
}

export default function CandyCard({ candy, index, vibeColor }: Props) {
  const { t } = useTranslation();
  const language = useAppStore((s) => s.language);
  const [imageError, setImageError] = useState(false);

  const name = language === 'nl' ? candy.name_nl : candy.name_en;
  const description = language === 'nl' ? candy.description_nl : candy.description_en;
  const fallbackEmoji = FALLBACK_EMOJIS[candy.fallback_illustration] ?? FALLBACK_EMOJIS.default;
  const typeLabel = candy.type === 'schepsnoep' ? t('schepsnoep') : t('verpakt');

  return (
    <Animated.View entering={FadeInRight.delay(index * 100).springify()}>
      <Pressable style={styles.card} onPress={() => Linking.openURL(candy.jamin_product_url)}>
        <View style={[styles.imageContainer, { backgroundColor: vibeColor + '22' }]}>
          {!imageError ? (
            <Image source={{ uri: candy.image_url }} style={styles.image} contentFit="contain" onError={() => setImageError(true)} />
          ) : (
            <Text style={styles.fallbackEmoji}>{fallbackEmoji}</Text>
          )}
        </View>
        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={2}>{name}</Text>
          <Text style={styles.description} numberOfLines={2}>{description}</Text>
          <View style={styles.badges}>
            <View style={[styles.badge, { backgroundColor: vibeColor + '33' }]}>
              <Text style={[styles.badgeText, { color: vibeColor }]}>{typeLabel}</Text>
            </View>
            <View style={styles.jaminBadge}>
              <Text style={styles.jaminText}>🏪 {t('available_at')}</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#1A1A1A', borderRadius: 20, marginHorizontal: 16, marginVertical: 6, overflow: 'hidden', elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.2, shadowRadius: 6 },
  imageContainer: { width: 90, height: 90, alignItems: 'center', justifyContent: 'center' },
  image: { width: 80, height: 80 },
  fallbackEmoji: { fontSize: 44 },
  content: { flex: 1, padding: 12, justifyContent: 'center', gap: 4 },
  name: { fontFamily: 'Poppins_700Bold', fontSize: 14, color: '#FFFFFF', lineHeight: 18 },
  description: { fontFamily: 'Poppins_400Regular', fontSize: 12, color: '#888888', lineHeight: 16 },
  badges: { flexDirection: 'row', gap: 6, marginTop: 4, flexWrap: 'wrap' },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  badgeText: { fontFamily: 'Poppins_700Bold', fontSize: 10 },
  jaminBadge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, backgroundColor: '#2A2A2A' },
  jaminText: { fontFamily: 'Poppins_400Regular', fontSize: 10, color: '#AAAAAA' },
});
