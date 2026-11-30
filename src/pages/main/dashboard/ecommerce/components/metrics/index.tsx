import { useTranslations } from "@/i18n";
import { BoxIcon, UsersIcon } from "@/icons";
import MetricCard from "./metric-card";

export default function EcommerceMetrics({summary}: any) {
  const t = useTranslations("ecommerce.metrics");
  const revenue = `Rs. ${summary.totalRevenue}`
  const stockValue = `Rs. ${summary.totalStockValue}`;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
      <MetricCard
        icon={<UsersIcon />}
        title="Total Items Sold"
        value={summary.totalItemsSold}
        change="11.01%"
        direction="up"
      />
      <MetricCard
        icon={<BoxIcon />}
        title="Total Sale"
        value={summary.totalSales}
        change="9.05%"
        direction="up"
      />
      <MetricCard
        icon={<BoxIcon />}
        title="Total Revenue"
        value={revenue}
        change="9.05%"
        direction="up"
      />
      <MetricCard
        icon={<BoxIcon />}
        title="Total Stock Value"
        value={stockValue}
        change="9.05%"
        direction="up"
      />
      <MetricCard
        icon={<BoxIcon />}
        title="Total Products"
        value={summary.totalProducts}
        change="9.05%"
        direction="up"
      />
    </div>
  );
}
