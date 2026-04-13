import * as Keychain from 'react-native-keychain';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { hubApi } from '../services/hubApi';

type AuthState = {
  isLoading: boolean;
  isAuthenticated: boolean;
  userName: string | null;
  signIn(email: string, password: string): Promise<void>;
  signInWithGoogle(): Promise<void>;
  signOut(): Promise<void>;
};

const STORAGE_SERVICE = 'york-hub-mobile';

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const credentials = await Keychain.getGenericPassword({
        service: STORAGE_SERVICE,
      });
      if (credentials) {
        setToken(credentials.password);
        setUserName(credentials.username);
      }
      setIsLoading(false);
    })();
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      isLoading,
      isAuthenticated: Boolean(token),
      userName,
      async signIn(email, password) {
        const session = await hubApi.signIn(email, password);
        await Keychain.setGenericPassword(session.name, session.token, {
          service: STORAGE_SERVICE,
        });
        setToken(session.token);
        setUserName(session.name);
      },
      async signInWithGoogle() {
        const session = await hubApi.signIn('google.user@york.ie', 'google');
        await Keychain.setGenericPassword(session.name, session.token, {
          service: STORAGE_SERVICE,
        });
        setToken(session.token);
        setUserName(session.name);
      },
      async signOut() {
        await Keychain.resetGenericPassword({ service: STORAGE_SERVICE });
        setToken(null);
        setUserName(null);
      },
    }),
    [isLoading, token, userName],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
