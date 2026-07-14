import { googleLoginRequest, loginRequest, registerRequest } from '@/api/routes/auth';
import { useAuthStore } from '@/store/auth';
import type { GoogleLoginPayload, LoginCredentials, RegisterPayload } from '@/types/auth';
import * as Burnt from '@/utils/toast';
import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

// ─── Standard Login ────────────────────────────────────────────────────────

export const useLogin = () => {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => {
      useAuthStore.getState().setAuthError(null);
      return loginRequest(credentials);
    },
    onSuccess: async (data) => {
      const token = data?.data?.accessToken ?? data?.data?.token ?? data?.accessToken ?? data?.token;
      const user = data?.data?.user ?? data?.user;
      await useAuthStore.getState().login(token, user, user?.role);
      router.replace('/(tabs)');
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ?? error?.message ?? 'Login failed. Please try again.';
      useAuthStore.getState().setAuthError(message);
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
    },
  });
};

// ─── Standard Register ─────────────────────────────────────────────────────

export const useRegister = () => {
  return useMutation({
    mutationFn: (payload: RegisterPayload) => {
      useAuthStore.getState().setAuthError(null);
      return registerRequest(payload);
    },
    onSuccess: async (data) => {
      const token = data?.data?.accessToken ?? data?.data?.token ?? data?.accessToken ?? data?.token;
      const user = data?.data?.user ?? data?.user;
      if (token) {
        await useAuthStore.getState().login(token, user, user?.role);
        router.replace('/(tabs)');
      } else {
        Burnt.toast({ title: 'Success', message: 'Registration successful! Please log in.', preset: 'done', duration: 3 });
        router.replace('/login');
      }
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ?? error?.message ?? 'Registration failed. Please try again.';
      useAuthStore.getState().setAuthError(message);
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
    },
  });
};

// ─── Google Login ──────────────────────────────────────────────────────────

export const useGoogleLogin = () => {
  return useMutation({
    mutationFn: (payload: GoogleLoginPayload) => {
      useAuthStore.getState().setAuthError(null);
      return googleLoginRequest(payload);
    },
    onSuccess: async (data) => {
      const token = data?.data?.accessToken ?? data?.data?.token ?? data?.accessToken ?? data?.token;
      const user = data?.data?.user ?? data?.user;
      await useAuthStore.getState().login(token, user, user?.role);
      router.replace('/(tabs)');
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ?? error?.message ?? 'Google sign-in failed. Try again.';
      useAuthStore.getState().setAuthError(message);
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
      useAuthStore.getState().setIsGoogleLoginInProgress(false);
    },
  });
};
