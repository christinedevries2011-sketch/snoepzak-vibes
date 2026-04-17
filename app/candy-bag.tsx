import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown, FadeIn, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import CandyCard from '../src/components/CandyCard';
import CandyBagIllustration from '../src/components/CandyBagIllustration';
import { useAppStore } from '../src/store';
import type { SavedBag } from '../src/types';

export default function CandyBagScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const vibe = useAppStore((s) => s.selectedVibe);
  const language = useAppStore((s) => s.language);
  const saveBag = useAppStore((s) => s.saveBag);
  const [visibleCount, setVisibleCount] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const saveScale = useSharedValue(1);
  const saveStyle = useAnimatedStyle(() => ({ transform: [{ scale: saveScale.value }] }));

  useEffect(() => {
    if (!vibe) return;
    const timers = vibe.candies.map((_, i) => setTimeout(() => setVisibleCount(i + 1), 400 + i * 200));
    return () => timers.forEach(clearTimeout);
  }, [vibe]);

  const handleSave = useCallback(() => {
    if (!vibe || isSaved) return;
    const bag: SavedBag = { id: `${vibe.id}_${Date.now()}`, vibe_id: vibe.id, vibe_name_nl: vibe.name_nl, vibe_name_en: vibe.name_en, vibe_emoji: vibe.emoji, vibe_color: vibe.color_primary, candies: vibe.candies, saved_at: new Date().toISOString() };
    saveBag(bag);
    setIsSaved(true);
    saveScale.value = withSpring(1.2, { damping: 6 }, () => { saveScale.value = withSpring(1); });
  }, [vibe, isSaved, saveBag]);

  const handleShare = useCallback(async () => {
    if (!vibe) return;
    const name = language === 'nl' ? vibe.name_nl : vibe.name_en;
    const candyNames = vibe.candies.map((c) => (language === 'nl' ? c.name_nl : c.name_en)).join(', ');
    try { await Share.share({ message: `${t('share_text')}\n\n${vibe.emoji} ${name}\n\n${candyNames}\n\n🏪 Jamin.nl` }); } catch (e) {}
  }, [vibe, language, t]);

  if (!vibe) { router.replace('/'); return null; }
  const name = language === 'nl' ? vibe.name_nl : vibe.name_en;

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <Animated.View entering={FadeIn.delay(100)} style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}><Text style={styles.backText}>←</Text></Pressable>
          <View style={styles.headerTitleArea}>
            <Text style={styles.headerEmoji}>{vibe.emoji}</Text>
            <Text style={[styles.headerTitle, { color: vibe.color_primary }]}>{name}</Text>
          </View>
          <View style={{ width: 44 }} />
        </Animated.View>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.bagSection}>
            <CandyBagIllustration vibeColor={vibe.color_primary} secondaryColor={vibe.color_secondary} candyCount={vibe.candies.length} filledCount={visibleCount} />
            <Text style={styles.bagHeadline}>{visibleCount >= vibe.candies.length ? t('bag_filled') : ''}</Text>
          </Animated.View>
          <View style={styles.candiesSection}>
            {vibe.candies.slice(0, visibleCount).map((candy, index) => (
              <CandyCard key={candy.id} candy={candy} index={index} vibeColor={vibe.color_primary} />
            ))}
          </View>
          {visibleCount >= vibe.candies.length && (
            <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.actions}>
              <Animated.View style={saveStyle}>
                <Pressable onPress={handleSave} style={[styles.actionBtn, { backgroundColor: isSaved ? '#2A2A2A' : vibe.color_primary }]}>
                  <Text style={[styles.actionBtnText, { color: isSaved ? '#666' : '#000' }]}>{isSaved ? '✅ Opgeslagen!' : `💾 ${t('save_bag')}`}</Text>
                </Pressable>
              </Animated.View>
              <Pressable onPress={handleShare} style={[styles.actionBtn, { backgroundColor: vibe.color_secondary }]}>
                <Text style={styles.actionBtnText}>📤 {t('share_bag')}</Text>
              </Pressable>
              <Pressable onPress={() => router.replace('/')} style={styles.tryAnotherBtn}>
                <Text style={[styles.tryAnotherText, { color: vibe.color_primary }]}>{t('try_another')} →</Text>
              </Pressable>
            </Animated.View>
          )}
          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D' },
  safeArea: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1E1E1E', alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 20, color: '#FFFFFF' },
  headerTitleArea: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  headerEmoji: { fontSize: 24 },
  headerTitle: { fontFamily: 'Poppins_800ExtraBold', fontSize: 22 },
  scroll: { paddingBottom: 20 },
  bagSection: { alignItems: 'center', paddingVertical: 16 },
  bagHeadline: { fontFamily: 'Poppins_700Bold', fontSize: 16, color: '#FFFFFF', marginTop: 8, textAlign: 'center' },
  candiesSection: { gap: 4 },
  actions: { paddingHorizontal: 16, paddingTop: 24, gap: 12, alignItems: 'stretch' },
  actionBtn: { paddingVertical: 16, borderRadius: 50, alignItems: 'center', elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8 },
  actionBtnText: { fontFamily: 'Poppins_800ExtraBold', fontSize: 16, color: '#FFFFFF' },
  tryAnotherBtn: { alignItems: 'center', paddingVertical: 12 },
  tryAnotherText: { fontFamily: 'Poppins_700Bold', fontSize: 16 },
});
