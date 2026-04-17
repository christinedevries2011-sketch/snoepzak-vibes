import React, { useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import VibeTile from '../src/components/VibeTile';
import vibesData from '../src/data/vibes.json';
import { useAppStore } from '../src/store';
import type { Vibe } from '../src/types';

export default function HomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const setSelectedVibe = useAppStore((s) => s.setSelectedVibe);

  const handleVibePress = useCallback((vibe: Vibe) => {
    setSelectedVibe(vibe);
    router.push('/vibe-intro');
  }, [router, setSelectedVibe]);

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
          <Text style={styles.logo}>🍬</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={() => router.push('/saved-bags')} style={styles.iconBtn}>
              <Text style={styles.iconBtnText}>🎒</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push('/settings')} style={styles.iconBtn}>
              <Text style={styles.iconBtnText}>⚙️</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.headlines}>
          <Text style={styles.headline}>{t('home_headline')}</Text>
          <Text style={styles.subtitle}>{t('home_subtitle')}</Text>
        </Animated.View>
        <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
          <Animated.View entering={FadeInUp.delay(300).springify()} style={styles.tilesWrapper}>
            {(vibesData as Vibe[]).map((vibe) => (
              <VibeTile key={vibe.id} vibe={vibe} onPress={handleVibePress} />
            ))}
          </Animated.View>
          <View style={styles.footer}>
            <Text style={styles.footerText}>Snoepzak Vibes 🍬</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D' },
  safeArea: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 12 },
  logo: { fontSize: 32 },
  headerRight: { flexDirection: 'row', gap: 8 },
  iconBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1E1E1E', alignItems: 'center', justifyContent: 'center' },
  iconBtnText: { fontSize: 20 },
  headlines: { paddingHorizontal: 20, paddingBottom: 16 },
  headline: { fontFamily: 'Poppins_800ExtraBold', fontSize: 34, color: '#FFFFFF', lineHeight: 40 },
  subtitle: { fontFamily: 'Poppins_400Regular', fontSize: 14, color: '#888888', marginTop: 4 },
  grid: { paddingHorizontal: 12, paddingBottom: 32 },
  tilesWrapper: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  footer: { alignItems: 'center', paddingVertical: 24 },
  footerText: { fontFamily: 'Poppins_400Regular', fontSize: 12, color: '#444444' },
});
