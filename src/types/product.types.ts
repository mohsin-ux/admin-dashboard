export interface Product {
  id: string;
  name: string;
  sku: string | null;
  salePrice: string;
  stockQuantity: number;
  createdAt: string;
}

export interface CreateProductPayload {
  name: string;
  sku?: string;
  salePrice: number;
  stockQuantity: number;
}
