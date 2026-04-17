import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Poppins_400Regular, Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';
import { useAppStore } from '../src/store';
import '../src/i18n';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Poppins_400Regular, Poppins_700Bold, Poppins_800ExtraBold });
  const loadPersistedState = useAppStore((s) => s.loadPersistedState);

  useEffect(() => { loadPersistedState(); }, []);

  if (!fontsLoaded) return null;

  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="vibe-intro" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="candy-bag" options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="saved-bags" options={{ animation: 'slide_from_bottom' }} />
        <Stack.Screen name="settings" options={{ animation: 'slide_from_bottom' }} />
      </Stack>
    </>
  );
}
