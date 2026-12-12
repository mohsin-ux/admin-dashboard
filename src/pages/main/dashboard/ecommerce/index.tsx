import { PageMeta } from "@/components/shared/page-meta";
import DemographicCard from "./components/demographic-card";
import EcommerceMetrics from "./components/metrics";
import MonthlySalesChart from "./components/monthly-sales-chart";
import MonthlyTarget from "./components/monthly-target";
import RecentOrders from "./components/recent-orders";
import SalesReport from "./components/sales-report";
import StatisticsChart from "./components/statistics-chart";

import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "@/api/dashboard.api";
import { useAuthStore } from "@/store/auth-store";

export default function EcommercePage() {
  const user = useAuthStore((state) => state.user);

  // 1. Fetch Summary
  const { data: summary, isLoading: isSummaryLoading } = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: dashboardApi.getSummary,
  });

  // 2. Fetch Sales Today
  const { data: salesToday, isLoading: isSalesLoading } = useQuery({
    queryKey: ["dashboard-sales-today"],
    queryFn: dashboardApi.getSalesToday,
  });

  // 3. Fetch Low Stock (only for Admin/Inventory Manager)
  const { data: lowStock } = useQuery({
    queryKey: ["dashboard-low-stock"],
    queryFn: () => dashboardApi.getLowStock(5),
    // enabled: user?.role === "ADMIN" || user?.role === "INVENTORY_MANAGER",
  });

  if (isSummaryLoading || isSalesLoading) {
    return <div className="p-6 text-gray-500">Loading dashboard...</div>;
  }
  return (
    <>
      <PageMeta
        title="React.js Ecommerce Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 space-y-6">
          <EcommerceMetrics summary={summary} />
        </div>
        {/* {user?.role === "ADMIN" && ( */}
        <div className="col-span-12">
          <SalesReport />
        </div>
        {/* )} */}
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <MonthlySalesChart />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <MonthlyTarget
            salesToday={salesToday}
            totalRevenue={summary?.totalRevenue}
          />
        </div>

        <div className="col-span-12">
          <StatisticsChart />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <DemographicCard />
        </div>

        <div className="col-span-12 xl:col-span-7">
          <RecentOrders />
        </div>
      </div>
    </>
  );
}
