import { api } from "./api";
import { type Sale } from "@/types/sales.types";



export const saleApi = {
  list: async (): Promise<Sale[]> => {
    const { data } = await api.get("/sales");
    return data.data || data; // Adjust based on your response wrapper
  },
};
  