import { api } from "./api";
import { type Product, type CreateProductPayload } from "@/types/product.types";

export const productApi = {
  list: async (): Promise<Product[]> => {
    const { data } = await api.get("/products");
    return data.data || data; // Depending on your global response interceptor
  },
  create: async (products: CreateProductPayload[]): Promise<Product[]> => {
    const { data } = await api.post("/products", { products });
    return data.data || data;
  },
  update: async (
    id: string,
    payload: Partial<CreateProductPayload>,
  ): Promise<Product> => {
    const { data } = await api.patch(`/products/${id}`, payload);
    return data.data || data;
  },
  remove: async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
  },
};
