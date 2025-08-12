import { create } from 'zustand';
import { storage } from '@/lib/storage';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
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
  error: null,
  
  login: async (email: string, _password: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser = {
        id: '1',
        name: 'Demo User',
        email: email
      };
      const mockToken = 'mock-jwt-token-12345';
      
      storage.set('token', mockToken);
      storage.set('user', mockUser);
      
      set({ token: mockToken, user: mockUser, isLoading: false });
    } catch (error: unknown) {
      console.error('Login error:', error);
      const message = error instanceof Error ? error.message : 'Login failed';
      set({ error: message, isLoading: false });
      throw error;
    }
  },
  
  register: async (name: string, email: string, _password: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockUser = {
        id: '1',
        name: name,
        email: email
      };
      const mockToken = 'mock-jwt-token-12345';
      
      storage.set('token', mockToken);
      storage.set('user', mockUser);
      
      set({ token: mockToken, user: mockUser, isLoading: false });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Registration failed';
      set({ error: message, isLoading: false });
      throw error;
    }
  },
  
  logout: () => {
    storage.remove('token');
    storage.remove('user');
    set({ user: null, token: null, error: null });
  },
  
  initializeAuth: () => {
    const token = storage.get('token');
    const user = storage.get('user');
    
    if (token && user) {
      set({ token, user });
    }
  },
  
  clearError: () => {
    set({ error: null });
  },
}));
