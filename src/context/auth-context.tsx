import { createContext, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import type { AuthResponse, AuthUser, UserLoginInput, UserRegistrationInput, UserUpdateInput } from '@shapeup/shared';
import { apiRequest } from '@/lib/api';

const STORAGE_KEY = 'shapeup:token';

type AuthContextValue = {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (input: UserLoginInput) => Promise<void>;
  register: (input: UserRegistrationInput) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  updateProfile: (input: UserUpdateInput) => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(STORAGE_KEY));
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function bootstrap() {
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const currentUser = await apiRequest<AuthUser>('/users/me', { method: 'GET' }, token);
        setUser(currentUser);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }

    void bootstrap();
  }, [token]);

  const value = useMemo<AuthContextValue>(() => ({
    token,
    user,
    isAuthenticated: Boolean(token && user),
    isLoading,
    async login(input) {
      const response = await apiRequest<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      localStorage.setItem(STORAGE_KEY, response.token);
      setToken(response.token);
      setUser(response.user);
    },
    async register(input) {
      const response = await apiRequest<AuthResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      localStorage.setItem(STORAGE_KEY, response.token);
      setToken(response.token);
      setUser(response.user);
    },
    logout() {
      localStorage.removeItem(STORAGE_KEY);
      setToken(null);
      setUser(null);
    },
    async refreshUser() {
      if (!token) return;
      const currentUser = await apiRequest<AuthUser>('/users/me', { method: 'GET' }, token);
      setUser(currentUser);
    },
    async updateProfile(input) {
      if (!token) return;
      const updatedUser = await apiRequest<AuthUser>('/users/me', {
        method: 'PUT',
        body: JSON.stringify(input),
      }, token);
      setUser(updatedUser);
    },
  }), [isLoading, token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
