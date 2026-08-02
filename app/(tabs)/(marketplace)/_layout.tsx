import { Stack } from 'expo-router';

export default function MarketplaceLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="sell" />
      <Stack.Screen name="details" />
      <Stack.Screen name="cart" />
      <Stack.Screen name="payment-success" />
    </Stack>
  );
}
