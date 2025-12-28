import { AuthProvider, useAuth } from '@/hooks/ctx';
import { Stack } from 'expo-router';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';


export default function RootLayout() {


  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthProvider>
        <ProtectedStack />
      </AuthProvider>
    </GestureHandlerRootView>
  );
}

function ProtectedStack() {
  const { isLoggedIn, hasOnboarded } = useAuth();

  return (
    <Stack>
      <Stack.Protected guard={!hasOnboarded}>
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      </Stack.Protected>


      <Stack.Protected guard={hasOnboarded && !isLoggedIn}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
             
              <Stack.Screen name="(advert)/main" options={{ headerShown: false }} />
           <Stack.Screen name="(advert)/details" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={isLoggedIn && hasOnboarded}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(advert)/main2" options={{ headerShown: false }} />
           <Stack.Screen name="(advert)/details2" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
