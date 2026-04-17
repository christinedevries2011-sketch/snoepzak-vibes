import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, withSequence, withRepeat, FadeIn, FadeInDown, ZoomIn, Easing } from 'react-native-reanimated';
import { useAppStore } from '../src/store';

const { width, height } = Dimensions.get('window');

function Particle({ delay }: { delay: number }) {
  const x = useSharedValue(Math.random() * width);
  const y = useSharedValue(height + 20);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const targetY = Math.random() * height * 0.6;
    setTimeout(() => {
      opacity.value = withTiming(1, { duration: 300 });
      y.value = withTiming(targetY, { duration: 1500 + Math.random() * 1000, easing: Easing.out(Easing.cubic) });
      setTimeout(() => { opacity.value = withTiming(0, { duration: 500 }); }, 1200);
    }, delay);
  }, []);

  const style = useAnimatedStyle(() => ({ position: 'absolute', left: x.value, top: y.value, opacity: opacity.value }));
  return <Animated.View style={style}><Text style={{ fontSize: 20 }}>{['🍬', '🍭', '⭐', '✨', '💫'][Math.floor(Math.random() * 5)]}</Text></Animated.View>;
}

export default function VibeIntroScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const vibe = useAppStore((s) => s.selectedVibe);
  const language = useAppStore((s) => s.language);
  const pulseScale = useSharedValue(1);
  const emojiRotate = useSharedValue(0);

  useEffect(() => {
    pulseScale.value = withRepeat(withSequence(withSpring(1.08, { damping: 8 }), withSpring(1, { damping: 8 })), -1, true);
    emojiRotate.value = withRepeat(withSequence(withTiming(-10, { duration: 400 }), withTiming(10, { duration: 400 }), withTiming(0, { duration: 200 })), -1, false);
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({ transform: [{ scale: pulseScale.value }] }));
  const emojiStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${emojiRotate.value}deg` }] }));

  if (!vibe) { router.replace('/'); return null; }

  const introText = language === 'nl' ? vibe.intro_text_nl : vibe.intro_text_en;

  return (
    <View style={[styles.container, { backgroundColor: vibe.color_primary }]}>
      {Array.from({ length: 12 }).map((_, i) => <Particle key={i} delay={i * 80} />)}
      <View style={[styles.gradientOverlay, { backgroundColor: vibe.color_secondary + '40' }]} />
      <SafeAreaView style={styles.safeArea}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={[styles.backText, { color: vibe.color_text }]}>← {t('back')}</Text>
        </Pressable>
        <View style={styles.content}>
          <Animated.View entering={ZoomIn.delay(200).springify()} style={pulseStyle}>
            <Animated.Text style={[styles.bigEmoji, emojiStyle]}>{vibe.emoji}</Animated.Text>
          </Animated.View>
          <Animated.Text entering={FadeInDown.delay(400).springify()} style={[styles.introText, { color: vibe.color_text }]}>{introText}</Animated.Text>
          <Animated.Text entering={FadeInDown.delay(550).springify()} style={[styles.vibeName, { color: vibe.color_text }]}>{language === 'nl' ? vibe.name_nl : vibe.name_en}</Animated.Text>
          <Animated.Text entering={FadeInDown.delay(700).springify()} style={[styles.tagline, { color: vibe.color_text + 'CC' }]}>{language === 'nl' ? vibe.tagline_nl : vibe.tagline_en}</Animated.Text>
          <Animated.View entering={FadeIn.delay(900)}>
            <Pressable onPress={() => router.push('/candy-bag')} style={({ pressed }) => [styles.ctaButton, { backgroundColor: vibe.color_secondary, opacity: pressed ? 0.85 : 1 }]}>
              <Text style={styles.ctaText}>{t('build_bag_cta')}</Text>
            </Pressable>
          </Animated.View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradientOverlay: { ...StyleSheet.absoluteFillObject, top: '50%' },
  safeArea: { flex: 1 },
  backBtn: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  backText: { fontFamily: 'Poppins_700Bold', fontSize: 16 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32, gap: 12 },
  bigEmoji: { fontSize: 96, textAlign: 'center' },
  introText: { fontFamily: 'Poppins_800ExtraBold', fontSize: 22, textAlign: 'center', letterSpacing: 1.5, marginTop: 8 },
  vibeName: { fontFamily: 'Poppins_700Bold', fontSize: 40, textAlign: 'center', lineHeight: 46 },
  tagline: { fontFamily: 'Poppins_400Regular', fontSize: 18, textAlign: 'center', lineHeight: 26 },
  ctaButton: { marginTop: 32, paddingHorizontal: 40, paddingVertical: 18, borderRadius: 50, elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 12 },
  ctaText: { fontFamily: 'Poppins_800ExtraBold', fontSize: 18, color: '#FFFFFF', textAlign: 'center' },
});
