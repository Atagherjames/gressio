import { AUTH_KEY } from "@/constants/url";
import { getSecureItem, saveSecureItem } from "@/hooks/function";
import axios from "axios";
import { Platform } from "react-native";

// Lazy accessor to avoid Metro circular require cycle:
// api/routes/auth.ts -> api/interceptor.ts -> store/auth.ts -> api/routes/auth.ts
const getAuthStore = () => {
    try {
        const { useAuthStore } = require("@/store/auth");
        return useAuthStore.getState();
    } catch {
        return null;
    }
};

let BASE_URL = process.env.EXPO_PUBLIC_API_URL!;
if (Platform.OS === "android" && BASE_URL.includes("localhost")) {
    BASE_URL = BASE_URL.replace("localhost", "10.0.2.2");
}

const API_KEY = process.env.EXPO_PUBLIC_API_KEY;

const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
    },
    timeout: 15000,
});

apiClient.interceptors.request.use(
    async (config) => {
        try {
            const authData = await getSecureItem<any>(AUTH_KEY);
            let token = "";

            if (authData) {
                token = typeof authData === 'object' ? authData.token : authData;
            }

            if (token) {
                const cleanToken = token.trim();
                const authHeader = cleanToken.startsWith('Bearer ') ? cleanToken : `Bearer ${cleanToken}`;

                config.headers = config.headers || {};

                if (typeof config.headers.set === 'function') {
                    config.headers.set('Authorization', authHeader);
                } else {
                    (config.headers as any).Authorization = authHeader;
                }
            }

            const cleanPayload = (obj: any): any => {
                if (Array.isArray(obj)) {
                    return obj.map(v => cleanPayload(v)).filter(v => v !== null && v !== undefined && v !== "");
                } else if (obj !== null && typeof obj === 'object') {
                    return Object.entries(obj).reduce((acc, [key, value]) => {
                        if (value !== null && value !== undefined && value !== "") {
                            const cleaned = cleanPayload(value);
                            acc[key] = cleaned;
                        }
                        return acc;
                    }, {} as any);
                }
                return obj;
            };

            if (config.data) {
                config.data = cleanPayload(config.data);
            }
            if (config.params) {
                config.params = cleanPayload(config.params);
            }
        } catch (error) {
        }
        return config;
    },
    (error) => Promise.reject(error),
);

// ── Refresh Token Queue & Response Interceptor ───────────────────────────────

let isRefreshing = false;
let failedQueue: Array<{
    resolve: (token: string) => void;
    reject: (error: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error);
        } else if (token) {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (!originalRequest) return Promise.reject(error);

        const requestUrl = originalRequest.url || '';
        const isAuthRoute =
            requestUrl.includes('/auth/login') ||
            requestUrl.includes('/auth/register') ||
            requestUrl.includes('/auth/refresh') ||
            requestUrl.includes('/auth/forgot-password') ||
            requestUrl.includes('/auth/reset-password');

        if (error.response?.status === 401 && !originalRequest._retry && !isAuthRoute) {
            if (isRefreshing) {
                return new Promise<string>((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then((newToken) => {
                        originalRequest.headers = originalRequest.headers || {};
                        const authHeader = newToken.startsWith('Bearer ') ? newToken : `Bearer ${newToken}`;
                        if (typeof originalRequest.headers.set === 'function') {
                            originalRequest.headers.set('Authorization', authHeader);
                        } else {
                            originalRequest.headers.Authorization = authHeader;
                        }
                        return apiClient(originalRequest);
                    })
                    .catch((err) => Promise.reject(err));
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const authData = await getSecureItem<any>(AUTH_KEY);
                const currentRefreshToken = authData?.refreshToken || getAuthStore()?.refreshToken;

                if (!currentRefreshToken) {
                    throw new Error('No refresh token available');
                }

                // Call refresh endpoint directly using bare axios to avoid interceptor recursion
                const refreshResponse = await axios.post(
                    `${BASE_URL}/auth/refresh`,
                    { refreshToken: currentRefreshToken },
                    {
                        headers: {
                            'Content-Type': 'application/json',
                            'x-api-key': API_KEY,
                        },
                        timeout: 10000,
                    }
                );

                const data = refreshResponse.data;
                const newAccessToken = data?.accessToken || data?.token;
                const newRefreshToken = data?.refreshToken || currentRefreshToken;

                if (!newAccessToken) {
                    throw new Error('No access token returned from refresh');
                }

                // Update SecureStore and Zustand Store
                await saveSecureItem(AUTH_KEY, {
                    ...authData,
                    token: newAccessToken,
                    refreshToken: newRefreshToken,
                });
                getAuthStore()?.setToken(newAccessToken);
                getAuthStore()?.setRefreshToken(newRefreshToken);

                // Drain pending queued requests
                processQueue(null, newAccessToken);

                // Retry original request
                const authHeader = newAccessToken.startsWith('Bearer ') ? newAccessToken : `Bearer ${newAccessToken}`;
                originalRequest.headers = originalRequest.headers || {};
                if (typeof originalRequest.headers.set === 'function') {
                    originalRequest.headers.set('Authorization', authHeader);
                } else {
                    originalRequest.headers.Authorization = authHeader;
                }
                return apiClient(originalRequest);
            } catch (refreshErr) {
                processQueue(refreshErr, null);
                // Refresh failed completely - sign out user cleanly
                await getAuthStore()?.logout().catch(() => {});
                return Promise.reject(refreshErr);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default apiClient;
