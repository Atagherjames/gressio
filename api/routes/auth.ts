import apiClient from '@/api/interceptor';
import type {
  ForgotPasswordPayload,
  GoogleLoginPayload,
  LoginCredentials,
  RegisterPayload,
  ResetPasswordPayload,
} from '@/types/auth';
import { encryptPayload } from '@/utils/encryption';

// ─── Auth ──────────────────────────────────────────────────────────────────

function formatOrEncrypt(body: any): any {
  if (process.env.EXPO_PUBLIC_PAYLOAD_ENCRYPTION_KEY) {
    try {
      return { payload: encryptPayload(body) };
    } catch {
    }
  }
  return body;
}

export const loginRequest = async (credentials: LoginCredentials) => {
  const body = {
    identifier: credentials.identifier || credentials.email || '',
    password: credentials.password,
  };
  const { data } = await apiClient.post('/auth/login', formatOrEncrypt(body));
  return data;
};

export const registerRequest = async (payload: RegisterPayload) => {
  const body = {
    username: payload.username,
    identifier: payload.identifier || payload.email || '',
    password: payload.password,
    university: payload.university || '',
  };
  const { data } = await apiClient.post('/auth/register', formatOrEncrypt(body));
  return data;
};

export const googleLoginRequest = async (payload: GoogleLoginPayload) => {
  const { data } = await apiClient.post('/auth/google/mobile', {
    idToken: payload.idToken,
    university: payload.university || '',
    clientType: payload.clientType || 'React-Native',
  });
  return data;
};

export const getCurrentUserRequest = async () => {
  const { data } = await apiClient.get('/auth/me');
  return data;
};

export const logoutRequest = async () => {
  const { data } = await apiClient.post('/auth/logout');
  return data;
};

export const forgotPasswordRequest = async (payload: ForgotPasswordPayload) => {
  const body = {
    identifier: payload.identifier || payload.email || '',
  };
  const { data } = await apiClient.post('/auth/forgot-password', body);
  return data;
};

export const resetPasswordRequest = async (payload: ResetPasswordPayload) => {
  const body = {
    token: payload.token,
    identifier: payload.identifier || payload.email || '',
    newPassword: payload.newPassword || payload.password || '',
  };
  const formatted = formatOrEncrypt(body);
  const url = formatted && formatted.payload ? '/auth/reset-password-encrypted' : '/auth/reset-password';
  const { data } = await apiClient.post(url, formatted);
  return data;
};

export const verifyAccountRequest = async (payload: { identifier: string; otp: string }) => {
  const { data } = await apiClient.post('/auth/verify-account', payload);
  return data;
};

export const requestVerificationOtpRequest = async (payload: { identifier: string }) => {
  const { data } = await apiClient.post('/auth/request-verification-otp', payload);
  return data;
};

export const verifyResetOtpRequest = async (payload: { identifier: string; otp: string }) => {
  const { data } = await apiClient.post('/auth/verify-reset-otp', {
    identifier: payload.identifier,
    token: payload.otp,
  });
  return data;
};

export const refreshTokenRequest = async (refreshToken: string) => {
  const { data } = await apiClient.post('/auth/refresh', { refreshToken });
  return data;
};


// export const sheerIdRequest = async (payload: { verificationId: string; university?: string }) => {
//   const { data } = await apiClient.post('/auth/sheerid', payload);
//   return data;
// };
