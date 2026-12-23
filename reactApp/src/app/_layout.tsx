import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { Tabs } from 'expo-router';

import 'react-native-reanimated';
import { AuthContextProvider } from '../context/authContext.js';
import { useAuth } from '../hooks/use-auth';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useEffect } from 'react';

export const unstable_settings = {
  anchor: '(tabs)',
};

const MainLayout = () => {
  const { isAuthenticated } = useAuth();
  const colorScheme = useColorScheme();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (typeof isAuthenticated == "undefined" || isAuthenticated == undefined) return;
    const inApp = segments[0] == '(tabs)';
    router.replace('/(tabs)');
  },[isAuthenticated])

  return(
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={{headerShown:false}}>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="signIn" options={{ headerShown: false }} />
          <Stack.Screen name="signUp" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  )

  /*return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="signIn"
          options={{
            title: 'Sign In',
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="signUp"
          options={{
            title: 'Sign Up',
            headerShown: false,
          }}
        />
        <Tabs.Screen
          name="modal"
          options={{
            title: 'Modal',
            // Hides 'modal' from appearing as a button on the bottom tab bar
            href: null, 
          }}
        />
      </Tabs>
      <StatusBar style="auto" />
    </ThemeProvider>
  );*/

}

export default function RootLayout() {
  return (
    <AuthContextProvider>
      <MainLayout />
    </AuthContextProvider>
  );
}
