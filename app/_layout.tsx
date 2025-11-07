import { ROUTES } from '@/constants/routes';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import Splash from './splash';

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <Splash onFinish={() => setShowSplash(false)} />;
  }

  // Map routes to screens after splash is hidden
  const screens = Object.entries(ROUTES).map(([name]) => ({ name }));

  return (
    <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
      {screens.map(({ name }) => (
        <Stack.Screen key={name} name={name} options={{ headerShown: false }} />
      ))}
      {/* Special screens */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
