import apiClient from '@/api/interceptor';
import { getCurrentUserRequest } from '@/api/routes/auth';
import { Splash } from '@/app/splash';
import { LAST_ACTIVITY_KEY, ONBOARDING_KEY } from '@/constants/url';
import { useSocket } from '@/hooks/useSocket';
import { useAuthStore, UserRole } from '@/store/auth';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { AuthContextType } from '@/types/screen';
import * as Burnt from '@/utils/toast';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';
import { useQueryClient } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';
import { AppState, AppStateStatus, View } from 'react-native';
import { INACTIVITY_TIMEOUT } from '../constants/data';
import { getSecureItem, saveSecureItem } from './function';
import { useGoogleLogin } from './useAuth';
import { useGoogleAuth } from './useGoogleAuth';
import { usePushNotifications, unregisterDevicePushToken } from './usePushNotifications';

export function useAuth() {
  const {
    isAuthenticated,
    setIsAuthenticated,
    hasOnboarded,
    setHasOnboarded,
    user,
    userRole,
    isLoading,
    isGoogleLoginInProgress,
    setIsGoogleLoginInProgress,
    selectedAccountType,
    setSelectedAccountType,
    authError,
    setAuthError,
  } = useAuthStore();

  const queryClient = useQueryClient();

  const logout = async () => {
    queryClient.clear();
    await unregisterDevicePushToken();
    await useAuthStore.getState().logout();
    router.replace('/(auth)/login' as any);
  };

  return {
    isLoggedIn: isAuthenticated,
    setIsLoggedIn: setIsAuthenticated,
    hasOnboarded,
    setHasOnboarded,
    user,
    role: userRole,
    isLoading,
    isGoogleLoginInProgress,
    setIsGoogleLoginInProgress,
    selectedAccountType,
    setSelectedAccountType,
    authError,
    setAuthError,
    logout,
  };
}

// ─── AuthContext (global actions: signInWithGoogle, signOut) ───────────────

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export const useGlobalAuthActions = () => {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error('useGlobalAuthActions must be used within an AuthProvider');
  return context;
};

function SocketBridge() {
  useSocket();
  return null;
}

function NotificationBridge() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  usePushNotifications(isAuthenticated);
  return null;
}

// ─── AuthProvider ─────────────────────────────────────────────────────────

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const useAuthStoreSetState = useAuthStore.setState as (
    updater: (prev: any) => any,
  ) => void;

  const { isLoading, isGoogleLoginInProgress, selectedAccountType, setIsGoogleLoginInProgress, setSelectedAccountType } =
    useAuthStore();

  const [fontsLoaded] = useFonts({
    OpenSans: require('../assets/fonts/OpenSans-VariableFont_wdth,wght.ttf'),
    'OpenSans-Italic': require('../assets/fonts/OpenSans-Italic-VariableFont_wdth,wght.ttf'),
  });

  const [isConnected, setIsConnected] = React.useState<boolean | null>(true);

  // ── Inactivity tracking ────────────────────────────────────────────────

  const updateLastActivity = async () => {
    if (useAuthStore.getState().isAuthenticated) {
      await saveSecureItem(LAST_ACTIVITY_KEY, Date.now());
    }
  };

  const checkInactivity = async () => {
    const { isAuthenticated } = useAuthStore.getState();
    if (!isAuthenticated) return false;

    const lastActivity = await getSecureItem<number>(LAST_ACTIVITY_KEY);
    if (lastActivity && Date.now() - lastActivity > INACTIVITY_TIMEOUT) {
      Burnt.toast({ title: 'Session Expired', message: 'Inactivity timeout. Please log in.', preset: 'error', duration: 3 });
      await signOut();
      return true;
    }
    return false;
  };

  useEffect(() => {
    const handleAppStateChange = async (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active') {
        const loggedOut = await checkInactivity();
        if (!loggedOut) await updateLastActivity();
      } else if (nextAppState === 'background') {
        await updateLastActivity();
      }
    };
    const sub = AppState.addEventListener('change', handleAppStateChange);
    return () => sub.remove();
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (useAuthStore.getState().isAuthenticated) {
      interval = setInterval(checkInactivity, 60_000);
    }
    return () => { if (interval) clearInterval(interval); };
  }, []);

  // ── Network monitoring ─────────────────────────────────────────────────

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state: NetInfoState) => {
      setIsConnected(state.isConnected);
    });
    return () => unsubscribe();
  }, []);

  const handleRetry = () => {
    NetInfo.fetch().then((state: NetInfoState) => setIsConnected(state.isConnected));
  };

  // ── Google Sign-In ─────────────────────────────────────────────────────

  const { promptAsync, idToken, isSuccess: isGoogleSuccess, isPending: isGoogleAuthPending, error: googleAuthError } = useGoogleAuth();
  const { mutate: googleLogin, isPending: isGoogleLoading } = useGoogleLogin();

  useEffect(() => {
    if (isGoogleSuccess && isGoogleLoginInProgress && idToken) {
      googleLogin(
        { idToken },
        {
          onError: (err: any) => {
            const errorMsg = err?.response?.data?.message ?? err?.message ?? 'Google sign-in failed on server.';
            console.error('[AuthContext] Backend Google login failed:', errorMsg);
            useAuthStore.getState().setAuthError(errorMsg);
            useAuthStore.setState((prev) => ({ ...prev, isGoogleLoginInProgress: false }));
          },
        },
      );
    }
  }, [isGoogleSuccess, idToken, googleLogin, isGoogleLoginInProgress]);

  useEffect(() => {
    if (googleAuthError && googleAuthError !== 'Cancelled') {
      useAuthStore.getState().setAuthError(`Google Sign-In Error: ${googleAuthError}`);
      Burnt.toast({ title: 'Google Sign-In Error', message: googleAuthError, preset: 'error', duration: 3 });
      setIsGoogleLoginInProgress(false);
    } else if (googleAuthError === 'Cancelled') {
      setIsGoogleLoginInProgress(false);
    }
  }, [googleAuthError]);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    if (isGoogleAuthPending) {
      setIsGoogleLoginInProgress(true);
      timeout = setTimeout(() => {
        console.warn('[AuthContext] Google login timed out after 30s.');
        setIsGoogleLoginInProgress(false);
      }, 30_000);
    } else if (!isGoogleSuccess && !isGoogleLoading) {
      setIsGoogleLoginInProgress(false);
    }
    return () => { if (timeout) clearTimeout(timeout); };
  }, [isGoogleAuthPending, isGoogleSuccess, isGoogleLoading]);

  const signInWithGoogle = async (accountType?: UserRole) => {
    useAuthStore.getState().setAuthError(null);
    if (accountType) setSelectedAccountType(accountType);
    setIsGoogleLoginInProgress(true);
    await promptAsync();
  };

  // ── Splash screen ──────────────────────────────────────────────────────

  useEffect(() => {
    if (!isLoading && fontsLoaded) SplashScreen.hideAsync();
  }, [isLoading, fontsLoaded]);

  // ── Hydration (on app start) ───────────────────────────────────────────

  useEffect(() => {
    const hydrate = async () => {
      try {
        const [storedAuth, storedOnboarding, lastActivity] = await Promise.all([
          getSecureItem<{ token: string; user: any; role: UserRole }>(
            require('@/constants/url').AUTH_KEY,
          ),
          getSecureItem<{ hasOnboarded: boolean }>(ONBOARDING_KEY),
          getSecureItem<number>(LAST_ACTIVITY_KEY),
          useMarketplaceStore.getState().hydrateCart(),
        ]);

        const storedToken = storedAuth?.token || (storedAuth as any)?.accessToken;
        const storedRefreshToken = (storedAuth as any)?.refreshToken || null;

        if (lastActivity && Date.now() - lastActivity > INACTIVITY_TIMEOUT && storedToken) {
          Burnt.toast({
            title: 'Session Expired',
            message: 'Your session has ended, please login.',
            preset: 'error',
            duration: 3,
          });
          await signOut();
          useAuthStoreSetState((prev) => ({ ...prev, isLoading: false }));
          return;
        }

        if (storedToken && storedAuth) {
          useAuthStoreSetState((prev) => ({
            ...prev,
            isAuthenticated: true,
            token: storedToken,
            refreshToken: storedRefreshToken,
            user: storedAuth.user ?? null,
            userRole: storedAuth.role ?? 'user',
            hasOnboarded: storedOnboarding?.hasOnboarded ?? true,
            isLoading: false,
            isGoogleLoginInProgress: false,
          }));
        } else {
          useAuthStoreSetState((prev) => ({
            ...prev,
            isAuthenticated: false,
            refreshToken: null,
            hasOnboarded: !!storedOnboarding?.hasOnboarded,
            isLoading: false,
            isGoogleLoginInProgress: false,
          }));
        }
      } catch {
        useAuthStoreSetState((prev) => ({ ...prev, isLoading: false }));
      }
    };

    hydrate();
  }, []);

  // ── Fetch current user profile after hydration ─────────────────────────

  useEffect(() => {
    const fetchUser = async () => {
      const token = useAuthStore.getState().token;
      if (!token) return;

      try {
        const res = await getCurrentUserRequest();
        const userData = res?.data || res;
        if (userData && (userData.id || userData.username)) {
          useAuthStoreSetState((prev) => {
            const newUser = { ...prev.user, ...userData };
            const newRole = userData.role ?? prev.userRole;
            saveSecureItem(require('@/constants/url').AUTH_KEY, {
              token: prev.token || token,
              refreshToken: prev.refreshToken,
              user: newUser,
              role: newRole,
            });
            return {
              ...prev,
              user: newUser,
              userRole: newRole,
            };
          });
        }
      } catch {
        // Silently fail — user stays logged in with cached data
      }
    };

    if (!isLoading && useAuthStore.getState().isAuthenticated) fetchUser();
  }, [isLoading]);

  // ── 401 interceptor ────────────────────────────────────────────────────

  useEffect(() => {
    const interceptor = apiClient.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequestUrl = error.config?.url || '';
        const isExcludedRoute =
          originalRequestUrl.includes('/auth/login') ||
          originalRequestUrl.includes('/auth/register') ||
          originalRequestUrl.includes('/users/account');

        const isAuthenticated = useAuthStore.getState().isAuthenticated;

        // Only trigger session expired toast if token refresh itself failed
        if (
          error.response?.status === 401 &&
          (originalRequestUrl.includes('/auth/refresh') || !isAuthenticated) &&
          !isExcludedRoute
        ) {
          Burnt.toast({
            title: 'Session Expired',
            message: 'Your session has ended, please login.',
            preset: 'error',
            duration: 3,
          });
          await signOut();
        }
        return Promise.reject(error);
      },
    );
    return () => apiClient.interceptors.response.eject(interceptor);
  }, []);

  // ── Sign out ───────────────────────────────────────────────────────────

  const queryClient = useQueryClient();

  const signOut = async () => {
    queryClient.clear();
    await unregisterDevicePushToken();
    await useAuthStore.getState().logout();
    router.replace('/login');
  };

  // ── Render ─────────────────────────────────────────────────────────────

  if (isLoading || !fontsLoaded) {
    return <Splash onFinish={undefined} />;
  }

  return (
    <AuthContext.Provider value={{ signInWithGoogle, signOut, isGoogleLoading }}>
      {/* SocketBridge mounts the persistent socket connection */}
      <SocketBridge />
      <NotificationBridge />
      <View
        style={{ flex: 1 }}
        onStartShouldSetResponderCapture={() => {
          updateLastActivity();
          return false;
        }}
      >
        {children}
      </View>
    </AuthContext.Provider>
  );
};
