import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getApiErrorMessage } from "@/api/api";
import { productApi } from "@/api/products.api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ErrorAlert from "@/pages/others/ui-elements/alerts/components/error-alert";
import type { CreateProductPayload, Product } from "@/types/product.types";
import { toast } from "sonner";

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
}

export function ProductFormModal({
  isOpen,
  onClose,
  product,
}: ProductFormModalProps) {
  const queryClient = useQueryClient();
  const isEditing = Boolean(product);
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [costPrice, setUnitCost] = useState("");
  const [salePrice, setSalePrice] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setName(product?.name ?? "");
    setSku(product?.sku ?? "");
    setUnitCost(product ? String(product.costPrice ?? "") : "");
    setSalePrice(product ? String(product.salePrice) : "");
    setStockQuantity(product ? String(product.stockQuantity) : "");
    setApiError(null);
  }, [isOpen, product]);

  const saveMutation = useMutation({
    mutationFn: async (payload: CreateProductPayload) => {
      if (product) {
        await productApi.update(product.id, payload);
      } else {
        await productApi.create([payload]);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success(
        isEditing
          ? "Product updated successfully"
          : "Product created successfully",
      );
      onClose();
    },
    onError: (error: unknown) => {
      const message = getApiErrorMessage(
        error,
        `Failed to ${isEditing ? "update" : "create"} product`,
      );
      toast.error(message);
      setApiError(message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    saveMutation.mutate({
      name,
      sku: sku || undefined,
      costPrice: Number(costPrice),
      salePrice: Number(salePrice),
      stockQuantity: Number(stockQuantity),
    });
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Product" : "Add New Product"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {apiError && (
            <ErrorAlert
              title={
                isEditing ? "Failed to Update Product" : "Failed to Add Product"
              }
              message={apiError}
            />
          )}
          <div>
            <Label className="mb-2">Product Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <Label className="mb-2">SKU (Optional)</Label>
            <Input
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              placeholder="e.g. COKE-001"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label className="mb-2">Unit Cost</Label>
              <Input
                type="number"
                step="0.01"
                value={costPrice}
                onChange={(e) => setUnitCost(e.target.value)}
                required
              />
            </div>
            <div>
              <Label className="mb-2">Sale Price</Label>
              <Input
                type="number"
                step="0.01"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                required
              />
            </div>
            <div>
              <Label className="mb-2">Stock Quantity</Label>
              <Input
                type="number"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
                required
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Save Product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
