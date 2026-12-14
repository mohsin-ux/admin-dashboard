export interface DashboardSummary {
  totalProducts: number;
  totalStockValue: number;
  totalSales: number;
  totalRevenue: number;
  totalItemsSold: number;
  totalUsers: number;
}

export interface SalesToday {
  count: number;
  revenue: number;
  itemsSold: number;
}

export interface LowStockProduct {
  id: string;
  name: string;
  sku: string;
  stockQuantity: number;
  salePrice: string;
}

export interface TopProduct {
  productId: string;
  name: string;
  sku: string;
  quantitySold: number;
  revenue: string;
}

export type ReportGranularity = "day" | "month";

export interface DashboardReportPoint {
  period: string;
  revenue: number;
  itemsSold: number;
  profit: number;
  salesCount: number;
}

export interface DashboardReportParams {
  granularity?: ReportGranularity;
  from?: string;
  to?: string;
}

export interface MonthlyTarget {
  month: string;
  target: number;
  revenue: number;
  todayRevenue: number;
  progress: number;
  remaining: number;
  lastMonthRevenue: number;
}
