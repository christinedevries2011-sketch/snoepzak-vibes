import React, { useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import Animated, { FadeInDown, FadeOutRight, Layout } from 'react-native-reanimated';
import { useAppStore } from '../src/store';
import type { SavedBag } from '../src/types';

function SavedBagCard({ bag, onDelete, language }: { bag: SavedBag; onDelete: (id: string) => void; language: 'nl' | 'en' }) {
  const { t } = useTranslation();
  const date = new Date(bag.saved_at);
  const dateStr = date.toLocaleDateString(language === 'nl' ? 'nl-NL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const name = language === 'nl' ? bag.vibe_name_nl : bag.vibe_name_en;

  const handleDelete = useCallback(() => {
    Alert.alert(
      language === 'nl' ? 'Verwijder snoepzak?' : 'Delete candy bag?',
      language === 'nl' ? 'Weet je zeker dat je deze snoepzak wilt verwijderen?' : 'Are you sure you want to delete this candy bag?',
      [{ text: language === 'nl' ? 'Annuleer' : 'Cancel', style: 'cancel' }, { text: t('delete'), style: 'destructive', onPress: () => onDelete(bag.id) }]
    );
  }, [bag.id, language, onDelete, t]);

  return (
    <Animated.View entering={FadeInDown.springify()} exiting={FadeOutRight} layout={Layout.springify()} style={[styles.bagCard, { borderLeftColor: bag.vibe_color, borderLeftWidth: 4 }]}>
      <View style={styles.bagCardContent}>
        <Text style={styles.bagCardEmoji}>{bag.vibe_emoji}</Text>
        <View style={styles.bagCardInfo}>
          <Text style={styles.bagCardName}>{name}</Text>
          <Text style={styles.bagCardDate}>{t('saved_at')} {dateStr}</Text>
          <Text style={styles.bagCardCandies}>{bag.candies.length} {language === 'nl' ? 'snoepjes' : 'sweets'}</Text>
        </View>
      </View>
      <Pressable onPress={handleDelete} style={styles.deleteBtn}><Text style={styles.deleteBtnText}>🗑️</Text></Pressable>
    </Animated.View>
  );
}

export default function SavedBagsScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const savedBags = useAppStore((s) => s.savedBags);
  const deleteBag = useAppStore((s) => s.deleteBag);
  const language = useAppStore((s) => s.language);

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}><Text style={styles.backBtnText}>←</Text></Pressable>
          <Text style={styles.headerTitle}>{t('saved_bags_title')}</Text>
          <View style={{ width: 44 }} />
        </View>
        {savedBags.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🎒</Text>
            <Text style={styles.emptyText}>{t('saved_bags_empty')}</Text>
            <Pressable onPress={() => router.replace('/')} style={styles.emptyCta}>
              <Text style={styles.emptyCtaText}>{t('saved_bags_empty_cta')} →</Text>
            </Pressable>
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
            {savedBags.map((bag) => <SavedBagCard key={bag.id} bag={bag} onDelete={deleteBag} language={language} />)}
            <View style={{ height: 40 }} />
          </ScrollView>
        )}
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
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, paddingHorizontal: 40 },
  emptyEmoji: { fontSize: 64 },
  emptyText: { fontFamily: 'Poppins_400Regular', fontSize: 16, color: '#888888', textAlign: 'center' },
  emptyCta: { paddingHorizontal: 32, paddingVertical: 14, backgroundColor: '#FF2D9A', borderRadius: 50 },
  emptyCtaText: { fontFamily: 'Poppins_700Bold', fontSize: 16, color: '#FFFFFF' },
  list: { paddingTop: 8, paddingHorizontal: 16, gap: 12 },
  bagCard: { backgroundColor: '#1A1A1A', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center' },
  bagCardContent: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  bagCardEmoji: { fontSize: 32 },
  bagCardInfo: { flex: 1, gap: 2 },
  bagCardName: { fontFamily: 'Poppins_700Bold', fontSize: 16, color: '#FFFFFF' },
  bagCardDate: { fontFamily: 'Poppins_400Regular', fontSize: 12, color: '#888888' },
  bagCardCandies: { fontFamily: 'Poppins_400Regular', fontSize: 12, color: '#666666' },
  deleteBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  deleteBtnText: { fontSize: 20 },
});
