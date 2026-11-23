// ─── Auth Types ────────────────────────────────────────────────────────────

export type UserRole = 'user' | 'creator' | 'admin' | string;

export interface User {
  id: string;
  email: string;
  username: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  gender?: string;
  university?: string;
  courseOfStudy?: string;
  profileImage?: string;
  bio?: string;
  role?: UserRole;
  isOnline?: boolean;
  lastSeen?: string;
  [key: string]: any;
}

export interface AuthState {
  // State
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  isLoading: boolean;
  token: string | null;
  refreshToken: string | null;
  user: User | null;
  userRole: UserRole | null;
  isGoogleLoginInProgress: boolean;
  selectedAccountType: UserRole | null;
  authError: string | null;

  // Actions
  setIsAuthenticated: (value: boolean) => void;
  setHasOnboarded: (value: boolean) => void;
  setIsLoading: (value: boolean) => void;
  setToken: (token: string | null) => void;
  setRefreshToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  setUserRole: (role: UserRole | null) => void;
  setIsGoogleLoginInProgress: (value: boolean) => void;
  setSelectedAccountType: (type: UserRole | null) => void;
  setSelectedProfession: (profession: string) => void;
  setAuthError: (error: string | null) => void;

  /** Persist login data to SecureStore + update state */
  login: (token: string, user: User, role?: UserRole, refreshToken?: string | null) => Promise<void>;

  /** Clear everything from SecureStore + reset state */
  logout: () => Promise<void>;
}


export interface UseGoogleAuthResult {
  promptAsync: () => Promise<void>;
  idToken: string | null;
  isSuccess: boolean;
  isPending: boolean;
  error: string | null;
}

// ─── Request Payloads ──────────────────────────────────────────────────────

export interface LoginCredentials {
  email?: string;
  identifier?: string;
  password: string;
}

export interface RegisterPayload {
  email?: string;
  identifier?: string;
  password: string;
  username: string;
  university?: string;
  firstName?: string;
  lastName?: string;
}

export interface GoogleLoginPayload {
  idToken: string;
  university?: string;
  clientType?: string;
  accountType?: string;
}

export interface ForgotPasswordPayload {
  email?: string;
  identifier?: string;
}

export interface ResetPasswordPayload {
  email?: string;
  identifier?: string;
  token: string;
  password?: string;
  newPassword?: string;
}