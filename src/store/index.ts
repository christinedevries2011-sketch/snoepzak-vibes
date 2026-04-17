import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../i18n';
import type { SavedBag, Vibe } from '../types';

interface AppState {
  language: 'nl' | 'en';
  soundEnabled: boolean;
  savedBags: SavedBag[];
  selectedVibe: Vibe | null;

  setLanguage: (lang: 'nl' | 'en') => void;
  setSoundEnabled: (enabled: boolean) => void;
  setSelectedVibe: (vibe: Vibe | null) => void;
  saveBag: (bag: SavedBag) => void;
  deleteBag: (bagId: string) => void;
  loadPersistedState: () => Promise<void>;
}

const STORAGE_KEYS = {
  LANGUAGE: 'snoepzak_language',
  SOUND: 'snoepzak_sound',
  SAVED_BAGS: 'snoepzak_saved_bags',
};

export const useAppStore = create<AppState>((set, get) => ({
  language: 'nl',
  soundEnabled: true,
  savedBags: [],
  selectedVibe: null,

  setLanguage: (lang) => {
    set({ language: lang });
    i18n.changeLanguage(lang);
    AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  },

  setSoundEnabled: (enabled) => {
    set({ soundEnabled: enabled });
    AsyncStorage.setItem(STORAGE_KEYS.SOUND, JSON.stringify(enabled));
  },

  setSelectedVibe: (vibe) => set({ selectedVibe: vibe }),

  saveBag: (bag) => {
    const existing = get().savedBags;
    const updated = [bag, ...existing];
    set({ savedBags: updated });
    AsyncStorage.setItem(STORAGE_KEYS.SAVED_BAGS, JSON.stringify(updated));
  },

  deleteBag: (bagId) => {
    const updated = get().savedBags.filter((b) => b.id !== bagId);
    set({ savedBags: updated });
    AsyncStorage.setItem(STORAGE_KEYS.SAVED_BAGS, JSON.stringify(updated));
  },

  loadPersistedState: async () => {
    try {
      const [lang, sound, bags] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE),
        AsyncStorage.getItem(STORAGE_KEYS.SOUND),
        AsyncStorage.getItem(STORAGE_KEYS.SAVED_BAGS),
      ]);
      if (lang === 'nl' || lang === 'en') {
        i18n.changeLanguage(lang);
        set({ language: lang });
      }
      if (sound !== null) set({ soundEnabled: JSON.parse(sound) });
      if (bags !== null) set({ savedBags: JSON.parse(bags) });
    } catch (e) {}
  },
}));
