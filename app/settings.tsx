import React from 'react';
import { View, Text, StyleSheet, Pressable, Switch, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAppStore } from '../src/store';
import Constants from 'expo-constants';

export default function SettingsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const language = useAppStore((s) => s.language);
  const soundEnabled = useAppStore((s) => s.soundEnabled);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const setSoundEnabled = useAppStore((s) => s.setSoundEnabled);
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}><Text style={styles.backBtnText}>←</Text></Pressable>
          <Text style={styles.headerTitle}>{t('settings_title')}</Text>
          <View style={{ width: 44 }} />
        </View>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.section}>
            <Text style={styles.sectionTitle}>{t('settings_language')}</Text>
            <View style={styles.languageButtons}>
              <Pressable onPress={() => setLanguage('nl')} style={[styles.langBtn, language === 'nl' && styles.langBtnActive]}>
                <Text style={styles.langBtnFlag}>🇳🇱</Text>
                <Text style={[styles.langBtnText, language === 'nl' && styles.langBtnTextActive]}>{t('language_dutch')}</Text>
              </Pressable>
              <Pressable onPress={() => setLanguage('en')} style={[styles.langBtn, language === 'en' && styles.langBtnActive]}>
                <Text style={styles.langBtnFlag}>🇬🇧</Text>
                <Text style={[styles.langBtnText, language === 'en' && styles.langBtnTextActive]}>{t('language_english')}</Text>
              </Pressable>
            </View>
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.row}>
            <Text style={styles.rowLabel}>{t('settings_sound')}</Text>
            <View style={styles.soundRow}>
              <Text style={styles.soundLabel}>{soundEnabled ? t('settings_sound_on') : t('settings_sound_off')}</Text>
              <Switch value={soundEnabled} onValueChange={setSoundEnabled} trackColor={{ false: '#333333', true: '#FF2D9A' }} thumbColor={soundEnabled ? '#FFFFFF' : '#888888'} />
            </View>
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.section}>
            <Text style={styles.sectionTitle}>{t('settings_about')}</Text>
            <View style={styles.aboutCard}>
              <Text style={styles.aboutAppName}>🍬 Snoepzak Vibes</Text>
              <Text style={styles.aboutVersion}>{t('app_version')} {version}</Text>
              <Text style={styles.disclaimer}>{t('settings_disclaimer')}</Text>
            </View>
          </Animated.View>
          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0D0D0D' },
  safeArea: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1E1E1E', alignItems: 'center', justifyContent: 'center' },
  backBtnText: { fontSize: 20, color: '#FFFFFF' },
  headerTitle: { flex: 1, fontFamily: 'Poppins_800ExtraBold', fontSize: 22, color: '#FFFFFF', textAlign: 'center' },
  content: { paddingHorizontal: 16, paddingTop: 8, gap: 16 },
  section: { gap: 12 },
  sectionTitle: { fontFamily: 'Poppins_700Bold', fontSize: 13, color: '#888888', letterSpacing: 1, textTransform: 'uppercase' },
  languageButtons: { flexDirection: 'row', gap: 12 },
  langBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 16, backgroundColor: '#1A1A1A', borderWidth: 2, borderColor: 'transparent' },
  langBtnActive: { borderColor: '#FF2D9A', backgroundColor: '#FF2D9A22' },
  langBtnFlag: { fontSize: 22 },
  langBtnText: { fontFamily: 'Poppins_700Bold', fontSize: 14, color: '#666666' },
  langBtnTextActive: { color: '#FF2D9A' },
  row: { backgroundColor: '#1A1A1A', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowLabel: { fontFamily: 'Poppins_700Bold', fontSize: 16, color: '#FFFFFF' },
  soundRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  soundLabel: { fontFamily: 'Poppins_400Regular', fontSize: 14, color: '#888888' },
  aboutCard: { backgroundColor: '#1A1A1A', borderRadius: 16, padding: 20, gap: 8 },
  aboutAppName: { fontFamily: 'Poppins_800ExtraBold', fontSize: 20, color: '#FFFFFF' },
  aboutVersion: { fontFamily: 'Poppins_400Regular', fontSize: 13, color: '#666666' },
  disclaimer: { fontFamily: 'Poppins_400Regular', fontSize: 12, color: '#555555', lineHeight: 18, marginTop: 4 },
});
