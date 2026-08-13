import { Stack } from 'expo-router';
export default function Layout() {
  return (
    <Stack initialRouteName="index" screenOptions={{ headerShown: false, orientation: 'portrait' }}>
      <Stack.Screen name="index" options={{ orientation: 'default' }} />
      <Stack.Screen name="details/[id]" options={{ orientation: 'default' }} />
      <Stack.Screen name="course-selection" options={{ orientation: 'default' }} />
      <Stack.Screen name="course-outline" options={{ orientation: 'default' }} />
      <Stack.Screen name="add-course" options={{ orientation: 'default' }} />
    </Stack>
  );
}
