import { api } from "./api";

export const authApi = {
  login: async (payload: any) => {
    const { data } = await api.post("/auth/login", payload);
    return data.data;
  },
  me: async () => {
    const { data } = await api.get("/auth/me");
    return data.data;
  },
  logout: async () => {
    await api.post("/auth/logout");
  },
};
