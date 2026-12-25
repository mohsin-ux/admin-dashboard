import { useQuery } from "@tanstack/react-query";
import { saleApi } from "@/api/sales.api";
import { PageMeta } from "@/components/shared/page-meta";
import DataTable from "@/components/shared/data-table";
import {
  type DataTableLabels,
  type DataTableRow,
} from "@/components/shared/data-table/types";

export default function SalesPage() {
  const {
    data: sales,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["sales"],
    queryFn: saleApi.list,
  });

  if (isLoading)
    return <div className="p-6 text-gray-500">Loading sales...</div>;
  if (isError)
    return <div className="p-6 text-red-500">Failed to load sales.</div>;

  // Map real DB data to the Table's expected shape
  const mappedData: DataTableRow[] =
    sales?.map((sale): DataTableRow => ({
      id: sale.id,
      name: `Sale #${sale.id.slice(-6).toUpperCase()}`, // Shortened ID for display
      brand: sale.user.name,
      date: new Date(sale.createdAt).toLocaleString(),
      price: `$${Number(sale.totalAmount).toFixed(2)}`,
      category: `${sale.totalQuantity} Items`,
      // status: "Success",
    })) || [];

  const salesLabels: DataTableLabels = {
    name: "Sale",
    brand: "Cashier",
    date: "Date",
    price: "Amount",
    category: "Items",
    status: "Status",
  };

  return (
    <>
      <PageMeta
        title="Sales | Admin Dashboard"
        description="View all completed transactions."
      />
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
              Sales History
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              View all completed transactions
            </p>
          </div>
        </div>

        {/* Reusing the products table with sales-specific labels */}
        <DataTable data={mappedData} labels={salesLabels} />
      </div>
    </>
  );
}
