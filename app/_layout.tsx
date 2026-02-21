import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

import { SwipeProvider } from '@/contexts/swipe-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  // Kindred: always dark mode
  const isDark = true;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
      <SwipeProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="light" />
      </SwipeProvider>
    </ThemeProvider>
    </GestureHandlerRootView>
  );
}
