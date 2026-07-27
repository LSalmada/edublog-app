import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

import { loginTeacher } from '@/services/auth';
import type { AuthSession, LoginCredentials } from '@/types/auth';

type AuthContextValue = {
  session: AuthSession | null;
  signIn: (credentials: LoginCredentials) => Promise<AuthSession>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(null);

  const value = useMemo<AuthContextValue>(() => ({
    session,
    signIn: async (credentials) => {
      const nextSession = await loginTeacher(credentials);
      setSession(nextSession);
      return nextSession;
    },
    signOut: () => setSession(null),
  }), [session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider.');
  }

  return context;
}
