import { create } from 'zustand';
import { User } from '../types';
import { authAPI } from '../services/api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  checkAuth: () => Promise<void>;
  loginDemo: () => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  checkAuth: async () => {
    // If demo user is already active in store, preserve authentication
    if (get().user && get().isAuthenticated) {
      set({ isLoading: false });
      return;
    }
    set({ isLoading: true, error: null });
    try {
      const data = await authAPI.getMe();
      set({ user: data.user, isAuthenticated: true, isLoading: false });
    } catch (err: any) {
      // If user had clicked demo previously, retain demo session
      const existingUser = get().user;
      if (existingUser) {
        set({ isAuthenticated: true, isLoading: false });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false, error: err.message });
      }
    }
  },

  loginDemo: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await authAPI.demoLogin();
      set({ user: data.user, isAuthenticated: true, isLoading: false });
    } catch (err: any) {
      // Seamless client-side demo fallback for instant local UI testing
      const demoUser: User = {
        id: 'demo-user-123',
        name: 'Demo IntelliMail User',
        email: 'demo@intellimail.io',
        profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      };
      set({ user: demoUser, isAuthenticated: true, isLoading: false });
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await authAPI.logout();
    } catch (err) {
      console.warn('Logout API warning:', err);
    }
    set({ user: null, isAuthenticated: false, isLoading: false });
  },

  setUser: (user) => set({ user, isAuthenticated: Boolean(user) }),
}));
