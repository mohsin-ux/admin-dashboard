export interface Product {
  id: string;
  name: string;
  sku: string | null;
  costPrice: string;
  salePrice: string;
  stockQuantity: number;
  createdAt: string;
}

export interface CreateProductPayload {
  name: string;
  sku?: string;
  costPrice?: number;
  salePrice: number;
  stockQuantity: number;
}
