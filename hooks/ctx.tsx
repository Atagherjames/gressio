import React, { createContext, useContext, useState } from 'react';

// Context type definition
type AuthContextType = {
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
  hasOnboarded: boolean;
  setHasOnboarded: (v: boolean) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  setIsLoggedIn: () => {},
  hasOnboarded: false,
  setHasOnboarded: () => {},
  logout: () => {},
});

// Context hook
export function useAuth() {
  return useContext(AuthContext);
}

// Provider for your entire app
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false);


  const logout = () => {
    setIsLoggedIn(false);
  };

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
