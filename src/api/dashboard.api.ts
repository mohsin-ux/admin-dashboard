import { api } from "./api";
import {
  type DashboardReportParams,
  type DashboardReportPoint,
  type DashboardSummary,
  type SalesToday,
  type LowStockProduct,
  type TopProduct,
  type MonthlyTarget,
} from "@/types/dashboard.types";

export const dashboardApi = {
  getSummary: async (): Promise<DashboardSummary> => {
    const { data } = await api.get("/dashboard/summary");
    return data.data; // Or data, depending on your global response interceptor
  },
  getSalesToday: async (): Promise<SalesToday> => {
    const { data } = await api.get("/dashboard/sales-today");
    return data.data;
  },
  getLowStock: async (threshold = 5): Promise<LowStockProduct[]> => {
    const { data } = await api.get(
      `/dashboard/low-stock?threshold=${threshold}`,
    );
    return data.data;
  },
  getTopProducts: async (limit = 5): Promise<TopProduct[]> => {
    const { data } = await api.get(`/dashboard/top-products?limit=${limit}`);
    return data.data;
  },
  getReport: async (
    params: DashboardReportParams = {},
  ): Promise<DashboardReportPoint[]> => {
    const { data } = await api.get("/dashboard/report", { params });
    return data.data;
  },
  getTarget: async (): Promise<MonthlyTarget> => {
    const { data } = await api.get("/dashboard/target");
    return data.data;
  },
  updateTarget: async (target: number): Promise<MonthlyTarget> => {
    const { data } = await api.put("/dashboard/target", { target });
    return data.data;
  },
};
