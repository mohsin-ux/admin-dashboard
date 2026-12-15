import { api } from "./api";
import type { User } from "@/store/auth-store";

export const authApi = {
  login: async (payload: {
    email: string;
    password: string;
  }): Promise<{ user: User }> => {
    const { data } = await api.post("/auth/login", {
      ...payload,
      client: "dashboard",
    });
    return data.data;
  },
  me: async (): Promise<User> => {
    const { data } = await api.get("/auth/me");
    return data.data;
  },
  changePassword: async (payload: {
    currentPassword: string;
    newPassword: string;
  }) => {
    const { data } = await api.post("/auth/change-password", payload);
    return data.data;
  },
  logout: async () => {
    await api.post("/auth/logout");
  },
};
