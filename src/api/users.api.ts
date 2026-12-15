import { api } from "./api";
import { type StoreUser, type CreateUserPayload } from "@/types/user.types";

export const userApi = {
  list: async (): Promise<StoreUser[]> => {
    const { data } = await api.get("/users");
    return data.data || data;
  },
  create: async (payload: CreateUserPayload): Promise<StoreUser> => {
    const { data } = await api.post("/users/employees", payload);
    return data.data || data;
  },
  update: async (
    id: string,
    payload: Partial<CreateUserPayload>,
  ): Promise<StoreUser> => {
    const { data } = await api.patch(`/users/${id}`, payload);
    return data.data || data;
  },
  remove: async (id: string): Promise<void> => {
    await api.delete(`/users/${id}`);
  },
  resetPassword: async (id: string, newPassword: string): Promise<string> => {
    const { data } = await api.patch(`/users/${id}/reset-password`, {
      newPassword,
    });
    return data.data?.message || data.message;
  },
};
