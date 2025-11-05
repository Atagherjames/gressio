import { ROUTES } from '@/constants/routes';
import { Stack } from 'expo-router';

export default function RootLayout() {
  const screens = Object.entries(ROUTES).map(([name, path]) => ({ name, path }));

  return (
    <>
      <Stack>
      {screens.map(({ name }) => (
  <Stack.Screen key={name} name={name} options={{ headerShown: false }} />
))}
{/* Special screens */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </>
  );
}
