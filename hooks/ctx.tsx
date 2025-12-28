import { AuthContextType } from '@/.expo/types/screen';
import { Splash } from '@/app/splash';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { deleteSecureItem, getSecureItem } from './function';


const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  setIsLoggedIn: () => {},
  hasOnboarded: false,
  setHasOnboarded: () => {},
  logout: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [authLoaded, setAuthLoaded] = useState(false);

  useEffect(() => {
    async function hydrate() {
      try {
        const onboardingData = await getSecureItem<{ hasOnboarded: boolean }>('onboardingStatus');
        setHasOnboarded(!!onboardingData?.hasOnboarded);

        const authData = await getSecureItem<{ token?: string }>('auth');
        setIsLoggedIn(!!authData?.token);
      } finally {
        setAuthLoaded(true);
      }
    }

    hydrate();
  }, []);

  const logout = async () => {
    await deleteSecureItem('auth');
    setIsLoggedIn(false);
  };
 
   if (!authLoaded) {
    return <Splash onFinish={undefined} />;
  }
  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        setIsLoggedIn,
        hasOnboarded,
        setHasOnboarded,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
