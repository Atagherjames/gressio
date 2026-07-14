import { UseGoogleAuthResult } from '@/types/auth';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { useEffect, useState } from 'react';

const CLIENT_ID = process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID;


export const useGoogleAuth = (): UseGoogleAuthResult => {
    const [idToken, setIdToken] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isPending, setIsPending] = useState(false);

    useEffect(() => {
        GoogleSignin.configure({
            webClientId: CLIENT_ID,
            offlineAccess: true,
        });
    }, []);

    const promptAsync = async () => {
        try {
            setIsPending(true);
            // Force logout first to clear cache and allow selecting a different account
            try {
                await GoogleSignin.revokeAccess();
                await GoogleSignin.signOut();
            } catch {
                // Ignore sign out error when no previous session exists
            }
            setIsSuccess(false);
            setIdToken(null);
            setError(null);

            await GoogleSignin.hasPlayServices();
            const response = await GoogleSignin.signIn();

            if (response.type === 'success') {
                const token = response.data.idToken;
                if (token) {
                    setIdToken(token);
                    setIsSuccess(true);
                } else {
                    throw new Error('No ID Token received');
                }
            } else {
                setIsSuccess(false);
            }
        } catch (err: any) {
            if (err.code === statusCodes.SIGN_IN_CANCELLED) {
                setError('Cancelled');
            } else if (err.code === statusCodes.IN_PROGRESS) {
                setError('In progress');
            } else if (err.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
                setError('Play services not available');
            } else {
                setError(err.message || 'Google Sign-In failed');
            }
            setIsSuccess(false);
        } finally {
            setIsPending(false);
        }
    };

    return {
        promptAsync,
        idToken,
        isSuccess,
        isPending,
        error
    };
};
