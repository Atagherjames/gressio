import { logoutRequest } from '@/api/routes/auth';
import { AUTH_KEY, LAST_ACTIVITY_KEY, ONBOARDING_KEY } from '@/constants/url';
import { deleteSecureItem, saveSecureItem } from '@/hooks/function';
import type { AuthState, UserRole } from '@/types/auth';
import { create } from 'zustand';
import { useMarketplaceStore } from './marketplaceStore';

export type { AuthState, User, UserRole } from '@/types/auth';

export const useAuthStore = create<AuthState>((set, get) => ({
  // Initial state
  isAuthenticated: false,
  hasOnboarded: false,
  isLoading: true,
  token: null,
  refreshToken: null,
  user: null,
  userRole: null,
  isGoogleLoginInProgress: false,
  selectedAccountType: null,
  authError: null,

  // Setters
  setIsAuthenticated: (value) => set({ isAuthenticated: value }),
  setHasOnboarded: (value) => set({ hasOnboarded: value }),
  setIsLoading: (value) => set({ isLoading: value }),
  setToken: (token) => set({ token }),
  setRefreshToken: (refreshToken) => set({ refreshToken }),
  setUser: (user) => {
    set({ user });
    const state = get();
    if (state.token && user) {
      saveSecureItem(AUTH_KEY, { token: state.token, refreshToken: state.refreshToken, user, role: state.userRole });
    }
  },
  setUserRole: (role) => set({ userRole: role }),
  setIsGoogleLoginInProgress: (value) => set({ isGoogleLoginInProgress: value }),
  setSelectedAccountType: (type) => set({ selectedAccountType: type }),
  setAuthError: (error) => set({ authError: error }),
  setSelectedProfession: (profession) =>
    set((state) => ({
      user: state.user ? { ...state.user, profession } : null,
    })),

  login: async (token, user, role, refreshToken) => {
    const cleanToken = token || (user as any)?.token || (user as any)?.accessToken || null;
    const cleanRefreshToken = refreshToken || (user as any)?.refreshToken || null;
    const resolvedRole: UserRole = role ?? user?.role ?? 'user';
    try {
      await Promise.all([
        saveSecureItem(AUTH_KEY, { token: cleanToken, refreshToken: cleanRefreshToken, user, role: resolvedRole }),
        saveSecureItem(LAST_ACTIVITY_KEY, Date.now()),
        saveSecureItem(ONBOARDING_KEY, { hasOnboarded: true }),
      ]);
    } catch (e) {
    }
    set({
      isAuthenticated: Boolean(cleanToken),
      hasOnboarded: true,
      token: cleanToken,
      refreshToken: cleanRefreshToken,
      user,
      userRole: resolvedRole,
      isGoogleLoginInProgress: false,
      authError: null,
    });
  },

  logout: async () => {
    try {
      if (get().isAuthenticated && get().token) {
        await logoutRequest().catch(() => { });
      }
      await Promise.all([
        deleteSecureItem(AUTH_KEY),
        deleteSecureItem(LAST_ACTIVITY_KEY),
        deleteSecureItem('MARKETPLACE_CART'),
      ]);
      useMarketplaceStore.getState().clearCart();
    } catch (e) {

    }
    set({
      isAuthenticated: false,
      token: null,
      refreshToken: null,
      user: null,
      userRole: null,
      isGoogleLoginInProgress: false,
      selectedAccountType: null,
      authError: null,
    });
  },
}));
