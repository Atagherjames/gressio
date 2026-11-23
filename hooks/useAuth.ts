import { googleLoginRequest, loginRequest, registerRequest, requestVerificationOtpRequest, verifyAccountRequest, verifyResetOtpRequest } from '@/api/routes/auth';
import { useAuthStore } from '@/store/auth';
import type { GoogleLoginPayload, LoginCredentials, RegisterPayload } from '@/types/auth';
import * as Burnt from '@/utils/toast';
import { useMutation } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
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
      const refreshToken = data?.data?.refreshToken ?? data?.refreshToken;
      const user = data?.data?.user ?? data?.user;
      await useAuthStore.getState().login(token, user, user?.role, refreshToken);
      router.replace('/(tabs)');
    },
    onError: (error: any, variables) => {
      const message =
        error?.response?.data?.message ?? error?.message ?? 'Login failed. Please try again.';
      const code = error?.response?.data?.code;
      if (code === 'UNVERIFIED_ACCOUNT') {
        Burnt.toast({ title: 'Verification Required', message, preset: 'error', duration: 3 });
        router.navigate({ pathname: '/(auth)/verify-otp' as any, params: { identifier: variables.identifier } });
        return;
      }
      useAuthStore.getState().setAuthError(message);
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (payload: RegisterPayload) => {
      useAuthStore.getState().setAuthError(null);
      return registerRequest(payload);
    },
    onSuccess: async (data, variables) => {
      const token = data?.data?.accessToken ?? data?.data?.token ?? data?.accessToken ?? data?.token;
      const refreshToken = data?.data?.refreshToken ?? data?.refreshToken;
      const user = data?.data?.user ?? data?.user;
      if (token) {
        await useAuthStore.getState().login(token, user, user?.role, refreshToken);
        router.replace('/(tabs)');
      } else {
        Burnt.toast({ title: 'Success', message: 'Registration successful! Please verify your account.', preset: 'done', duration: 3 });
        router.navigate({ pathname: '/(auth)/verify-otp' as any, params: { identifier: variables.identifier || variables.email, autoRequest: 'false' } });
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
      const refreshToken = data?.data?.refreshToken ?? data?.refreshToken;
      const user = data?.data?.user ?? data?.user;
      await useAuthStore.getState().login(token, user, user?.role, refreshToken);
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

// ─── Verification ──────────────────────────────────────────────────────────

export const useVerifyAccount = () => {
  return useMutation({
    mutationFn: (payload: { identifier: string; otp: string }) => verifyAccountRequest(payload),
    onSuccess: () => {
      Burnt.toast({ title: 'Success', message: 'Account verified! Please log in.', preset: 'done', duration: 3 });
      router.replace('/login');
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? error?.message ?? 'Verification failed.';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    },
  });
};

export const useRequestVerificationOtp = () => {
  return useMutation({
    mutationFn: (payload: { identifier: string }) => requestVerificationOtpRequest(payload),
    onSuccess: () => {
      Burnt.toast({ title: 'Success', message: 'A new verification code has been sent.', preset: 'done', duration: 3 });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? error?.message ?? 'Failed to send verification code.';
      Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
    },
  });
};

export const useVerifyResetOtp = () => {
  return useMutation({
    mutationFn: (payload: { identifier: string; otp: string }) => verifyResetOtpRequest(payload),
  });
};

// export const useSheerIdVerification = () => {
//   return useMutation({
//     mutationFn: (payload: { verificationId: string; university?: string }) => sheerIdRequest(payload),
//     onSuccess: async (data) => {
//       const token = data?.data?.accessToken ?? data?.data?.token ?? data?.accessToken ?? data?.token;
//       const user = data?.data?.user ?? data?.user;
//       if (token) {
//         await useAuthStore.getState().login(token, user, user?.role);
//         router.replace('/(tabs)');
//       } else {
//         Burnt.toast({ title: 'Success', message: 'Student verification successful!', preset: 'done', duration: 3 });
//       }
//     },
//     onError: (error: any) => {
//       const message = error?.response?.data?.message ?? error?.message ?? 'Student verification failed.';
//       Burnt.toast({ title: 'Error', message, preset: 'error', duration: 3 });
//     },
//   });
// };
