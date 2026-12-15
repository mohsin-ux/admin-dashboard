import { create } from "zustand";

export interface AuthRole {
  id?: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  roleId?: string | null;
  role: AuthRole | null;
  mustChangePassword: boolean;
}

interface AuthState {
  user: User | null;
  setUser: (user: User) => void;
  clearUser: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}));
