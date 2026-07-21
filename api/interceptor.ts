import { AUTH_KEY } from "@/constants/url";
import { getSecureItem } from "@/hooks/function";
import axios from "axios";
import { Platform } from "react-native";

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
        "Cache-Control": "no-cache",
        "Pragma": "no-cache",
        "Expires": "0",
    },
    timeout: 15000,
});

apiClient.interceptors.request.use(
    async (config) => {
        try {
            const authData = await getSecureItem<any>(AUTH_KEY);
            let token = "";

            if (authData) {
                // Handle both object {token: '...'} and raw string formats
                token = typeof authData === 'object' ? authData.token : authData;
            }

            if (token) {
                const cleanToken = token.trim();
                const authHeader = cleanToken.startsWith('Bearer ') ? cleanToken : `Bearer ${cleanToken}`;

                // Ensure headers object exists
                config.headers = config.headers || {};

                // Set Authorization header using standard casing
                if (typeof config.headers.set === 'function') {
                    config.headers.set('Authorization', authHeader);
                } else {
                    (config.headers as any).Authorization = authHeader;
                }


            } else {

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
            // 
        }
        return config;
    },
    (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default apiClient;
