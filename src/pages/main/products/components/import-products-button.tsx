import { useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import * as XLSX from "xlsx";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/api/api";
import { productApi } from "@/api/products.api";
import { Button } from "@/components/ui/button";
import { UploadIcon } from "@/icons";
import type { CreateProductPayload } from "@/types/product.types";

const toNumber = (value: unknown) => {
  if (value === "" || value === null || value === undefined) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

function toProductPayload(
  row: Record<string, unknown>,
): CreateProductPayload | null {
  const name = String(row.name ?? "").trim();
  const salePrice = toNumber(row.salePrice);
  const stockQuantity = toNumber(row.stockQuantity);
  if (!name || salePrice === null || stockQuantity === null) return null;

  const sku = String(row.sku ?? "").trim();
  const costPrice = toNumber(row.costPrice);
  return {
    name,
    salePrice,
    stockQuantity,
    ...(sku ? { sku } : {}),
    ...(costPrice !== null ? { costPrice } : {}),
  };
}

export function ImportProductsButton() {
  const inputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const importMutation = useMutation({
    mutationFn: productApi.create,
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success(
        `${created.length} product${created.length === 1 ? "" : "s"} imported`,
      );
    },
    onError: (error: unknown) => {
      toast.error(getApiErrorMessage(error, "Failed to import products"));
    },
  });

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    console.log(
      "event that is target which is the input of file upload",
      event,
    );

    const file = event.target.files?.[0];
    console.log('it is the file targeted', file);
    
    event.target.value = "";
    if (!file) return;

    try {
      const workbook = XLSX.read(await file.arrayBuffer());
      console.log("it is the array buffer for filr", file.arrayBuffer());

      console.log('it is the workbook gets from the xlsx', workbook);
      
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      if (!sheet) {
        toast.error("No sheet found in the Excel file");
        return;
      }

      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
        defval: "",
      });
      console.log('the object of excel sheet', rows);
      
      const products: CreateProductPayload[] = [];
      for (const [index, row] of rows.entries()) {
        const product = toProductPayload(row);
        if (!product) {
          toast.error(
            `Row ${index + 2} needs a name, salePrice and stockQuantity`,
          );
          return;
        }
        products.push(product);
      }

      if (products.length === 0) {
        toast.error("No products found in the Excel file");
        return;
      }

      importMutation.mutate(products);
    } catch {
      toast.error("Could not read the Excel file");
    }
  };

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={() => inputRef.current?.click()}
        disabled={importMutation.isPending}
      >
        <UploadIcon className="mr-2 size-4" />
        {importMutation.isPending ? "Importing..." : "Import Excel"}
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        className="hidden"
        onChange={handleFileChange}
      />
    </>
  );
}
