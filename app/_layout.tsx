import { Toaster } from '@/components/ui/Toaster';
import { AuthProvider, useAuth } from '@/hooks/ctx';
import NetInfo from '@react-native-community/netinfo';
import { focusManager, onlineManager, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import React, { useEffect } from 'react';
import { AppState, AppStateStatus, Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';

// Configure online status manager for mobile network connectivity
onlineManager.setEventListener((setOnline) => {
  return NetInfo.addEventListener((state) => {
    setOnline(!!state.isConnected);
  });
});

function onAppStateChange(status: AppStateStatus) {
  if (Platform.OS !== 'web') {
    focusManager.setFocused(status === 'active');
  }
}

// Create a client with optimal mobile defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5,
    },
  },
});

export default function RootLayout() {
  useEffect(() => {
    const subscription = AppState.addEventListener('change', onAppStateChange);
    return () => subscription.remove();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <ProtectedStack />
            <Toaster position="top-center" />
          </AuthProvider>
        </QueryClientProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}

function ProtectedStack() {
  const { isLoggedIn, hasOnboarded } = useAuth();

  return (
    <Stack screenOptions={{ orientation: 'portrait' }}>
      <Stack.Protected guard={!hasOnboarded}>
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      </Stack.Protected>


      <Stack.Protected guard={hasOnboarded && !isLoggedIn}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
        <Stack.Screen name="forgot-password" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={isLoggedIn && hasOnboarded}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(advert)/main" options={{ headerShown: false }} />
        <Stack.Screen name="(advert)/details" options={{ headerShown: false }} />
        <Stack.Screen name="(advert)/create" options={{ headerShown: false }} />
        <Stack.Screen name="(advert)/audience" options={{ headerShown: false }} />
        <Stack.Screen name="(advert)/budget" options={{ headerShown: false }} />
        <Stack.Screen name="(advert)/success" options={{ headerShown: false }} />
        <Stack.Screen name="news/index" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
