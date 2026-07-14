import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false, orientation: 'portrait' }}>
      <Stack.Screen name="preview" options={{ orientation: 'default' }} />
      <Stack.Screen name="details" options={{ orientation: 'default' }} />
    </Stack>
  );
}
