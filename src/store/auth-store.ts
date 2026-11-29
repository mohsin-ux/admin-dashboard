import { create } from "zustand";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string | null;
  storeId: string | null;
  isSuperAdmin: boolean;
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
