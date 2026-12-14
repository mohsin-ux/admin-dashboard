import { type Product } from "@/types/product.types";

export interface SaleItem {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: string;
  subtotal: string;
  product?: Product;
}

export interface Sale {
  id: string;
  userId: string;
  totalAmount: string;
  totalQuantity: number;
  createdAt: string;
  items: SaleItem[];
  user: Record<string, string>;
}
