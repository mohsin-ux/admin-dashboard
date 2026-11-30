import { useQuery } from "@tanstack/react-query";
import { productApi } from "@/api/products.api";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@/icons";
import TableThree from "@/pages/main/products/table-three";
import {
  type TableThreeLabels,
  type Transaction,
} from "@/pages/main/products/table-three/types";
import { useAuthStore } from "@/store/auth-store";
import type { Product } from "@/types/product.types";
import { useState } from "react";
import { DeleteProductDialog } from "./components/delete-product-dialog";
import { ProductFormModal } from "./components/product-form-modal";

export default function ProductsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const user = useAuthStore((state) => state.user);
  const canCreate =
    user?.role === "ADMIN" || user?.role === "INVENTORY_MANAGER";

  const {
    data: products,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: productApi.list,
  });

  const findProduct = (transaction: Transaction) =>
    products?.find((p) => String(p.id) === String(transaction.id));

  const handleEdit = (transaction: Transaction) => {
    const product = findProduct(transaction);
    if (!product) return;
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (transaction: Transaction) => {
    const product = findProduct(transaction);
    if (product) setDeletingProduct(product);
  };

  if (isLoading)
    return <div className="p-6 text-gray-500">Loading products...</div>;
  if (isError)
    return <div className="p-6 text-red-500">Failed to load products.</div>;

  // Map your real DB data to the Table's expected shape
  const mappedData: Transaction[] =
    products?.map((p) => ({
      id: p.id,
      name: p.name,
      brand: p.sku || "NO-SKU",
      date: new Date(p.createdAt).toLocaleDateString(),
      price: `$${Number(p.salePrice).toFixed(2)}`,
      category: `Stock: ${p.stockQuantity}`,
      // If stock is low, mark as "Failed" so it turns red. Otherwise "Success" (green).
      status: p.stockQuantity > 5 ? "Success" : "Failed",
    })) || [];

  const productLabels: TableThreeLabels = {
    name: "Product Name",
    brand: "SKU",
    price: "Sale Price",
    category: "Stock Quantity",
    status: "Stock Status",
  };

  return (
    <div className="space-y-6">
      {/* Header with Create Button */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
            Products
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage your store inventory
          </p>
        </div>
        {canCreate && (
          <Button size="sm" onClick={() => setIsModalOpen(true)}>
            <PlusIcon className="mr-2 size-4" /> Add Product
          </Button>
        )}
      </div>

      {/* The Table Component */}
      <TableThree
        labels={productLabels}
        data={mappedData}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ProductFormModal
        isOpen={isModalOpen}
        product={editingProduct}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
      />

      <DeleteProductDialog
        product={deletingProduct}
        onClose={() => setDeletingProduct(null)}
      />
    </div>
  );
}
