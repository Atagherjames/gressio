import { useAuth } from '@/hooks/ctx';
import { Redirect } from 'expo-router';

import { Splash } from '@/app/splash';

export default function Index() {
  const { isLoggedIn, hasOnboarded, isLoading } = useAuth();

  if (isLoading) return <Splash onFinish={undefined} />;

  if (!hasOnboarded) {
    return <Redirect href="/onboarding" />;
  }

  if (isLoggedIn) {
    return <Redirect href="/(tabs)" />;
  }

  return <Redirect href="/login" />;
}
