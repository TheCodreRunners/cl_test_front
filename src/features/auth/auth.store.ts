import { create } from 'zustand';
import { storage } from '@/lib/storage';
import { authApi } from './auth.api';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  initializeAuth: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  isInitialized: false,
  error: null,
  
  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.login({ email, password });
      
      storage.set('token', response.token);
      storage.set('user', response.user);
      
      set({ token: response.token, user: response.user, isLoading: false });
    } catch (error: unknown) {
      console.error('Login error:', error);
      let message = 'Login failed';
      
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { data?: { message?: string } } };
        message = axiosError.response?.data?.message || message;
      } else if (error instanceof Error) {
        message = error.message;
      }
      
      set({ error: message, isLoading: false });
      throw error;
    }
  },
  
  register: async (name: string, email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.register({ name, email, password });
      
      storage.set('token', response.token);
      storage.set('user', response.user);
      
      set({ token: response.token, user: response.user, isLoading: false });
    } catch (error: unknown) {
      console.error('Register error:', error);
      let message = 'Registration failed';
      
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { data?: { message?: string } } };
        message = axiosError.response?.data?.message || message;
      } else if (error instanceof Error) {
        message = error.message;
      }
      
      set({ error: message, isLoading: false });
      throw error;
    }
  },
  
  logout: () => {
    storage.remove('token');
    storage.remove('user');
    set({ user: null, token: null, error: null, isInitialized: true });
  },
  
  initializeAuth: () => {
    const token = storage.get('token');
    const user = storage.get('user');
    
    if (token && user) {
      set({ token, user, isInitialized: true });
    } else {
      set({ isInitialized: true });
    }
  },
  
  clearError: () => {
    set({ error: null });
  },
}));
