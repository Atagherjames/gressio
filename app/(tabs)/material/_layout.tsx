import { Stack } from 'expo-router';
export default function Layout() {
  return (
    <Stack initialRouteName="index" screenOptions={{ headerShown: false, orientation: 'portrait' }}>
      <Stack.Screen name="index" options={{ orientation: 'default' }} />
      <Stack.Screen name="details/[id]" options={{ orientation: 'default' }} />
    </Stack>
  );
}
