import { useQuery } from "@tanstack/react-query";
import type { ApexOptions } from "apexcharts";
import { useMemo, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { getApiErrorMessage } from "@/api/api";
import { dashboardApi } from "@/api/dashboard.api";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/contexts";
import ErrorAlert from "@/pages/others/ui-elements/alerts/components/error-alert";
import type { ReportGranularity } from "@/types/dashboard.types";
import { cn } from "@/utils";
import {
  fillDailyReport,
  formatPeriodLabel,
  getDefaultReportRange,
  sortMonthlyReport,
} from "./data";

const granularities: ReportGranularity[] = ["day", "month"];

export default function SalesReport() {
  const locale = "en";
  const { theme } = useTheme();

  const [granularity, setGranularity] = useState<ReportGranularity>("day");
  const [range, setRange] = useState(() => getDefaultReportRange("day"));

  const handleGranularityChange = (next: ReportGranularity) => {
    setGranularity(next);
    setRange(getDefaultReportRange(next));
  };

  const isRangeValid =
    range.from === "" || range.to === "" || range.from <= range.to;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["dashboard-report", granularity, range.from, range.to],
    queryFn: () =>
      dashboardApi.getReport({
        granularity,
        from: range.from || undefined,
        to: range.to || undefined,
      }),
    enabled: isRangeValid,
  });

  const points = useMemo(() => {
    if (!data) return [];
    if (granularity === "month") return sortMonthlyReport(data);
    if (!range.from || !range.to || !isRangeValid) return data;
    return fillDailyReport(data, range.from, range.to);
  }, [data, granularity, range, isRangeValid]);

  const formatCurrency = (value: number) =>
    `Rs. ${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value)}`;

  const formatCompact = (value: number) =>
    new Intl.NumberFormat(locale, {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);

  const formatCount = (value: number) =>
    new Intl.NumberFormat(locale).format(value);

  const options: ApexOptions = {
    colors: ["#465FFF", "#12B76A", "#F79009"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "line",
      height: 320,
      toolbar: { show: false },
      zoom: { enabled: false },
    },
    stroke: { curve: "smooth", width: [2, 2, 0] },
    dataLabels: { enabled: false },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "right",
      labels: { colors: theme === "dark" ? "#94A3B8" : "#364153" },
    },
    xaxis: {
      categories: points.map((point) =>
        formatPeriodLabel(point.period, granularity, locale),
      ),
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: {
        rotate: -45,
        hideOverlappingLabels: true,
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#364153",
          fontFamily: "Outfit, sans-serif",
        },
      },
      tooltip: { enabled: false },
    },
    yaxis: {
      labels: {
        formatter: formatCompact,
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#364153",
          fontFamily: "Outfit, sans-serif",
        },
      },
    },
    grid: {
      borderColor: theme === "dark" ? "#1E2640" : "#F3F4F6",
      strokeDashArray: 0,
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (value: number, opts?: { seriesIndex?: number }) =>
          opts?.seriesIndex === 2 ? formatCount(value) : formatCurrency(value),
      },
    },
    noData: { text: "No sales in this period." },
  };

  const series = [
    { name: "Revenue", data: points.map((point) => point.revenue) },
    { name: "Profit", data: points.map((point) => point.profit) },
    // { name: "Sales", data: points.map((point) => point.salesCount) },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white px-5 py-5 sm:px-6 sm:py-6 dark:border-gray-800 dark:bg-white/3">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Sales Report
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Revenue and profit for the selected period
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ButtonGroup className="gap-0.5 rounded-lg bg-gray-100 p-0.5 *:data-slot:rounded-md! dark:bg-gray-900">
            {granularities.map((option) => (
              <Button
                key={option}
                variant="ghost"
                size="sm"
                onClick={() => handleGranularityChange(option)}
                className={cn(
                  "h-8 px-3 text-sm font-medium transition-colors",
                  granularity === option
                    ? "bg-white text-gray-900 shadow-theme-xs hover:bg-white hover:text-gray-900 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-800 dark:hover:text-white"
                    : "",
                )}
              >
                {option === "day" ? "Daily" : "Monthly"}
              </Button>
            ))}
          </ButtonGroup>

          <label className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span>From</span>
            <Input
              type="date"
              value={range.from}
              max={range.to || undefined}
              onChange={(event) =>
                setRange((prev) => ({ ...prev, from: event.target.value }))
              }
              className="h-9 w-36 px-2.5 text-sm"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span>To</span>
            <Input
              type="date"
              value={range.to}
              min={range.from || undefined}
              onChange={(event) =>
                setRange((prev) => ({ ...prev, to: event.target.value }))
              }
              className="h-9 w-36 px-2.5 text-sm"
            />
          </label>
        </div>
      </div>

      {isError ? (
        <ErrorAlert
          title="Failed to Load Report"
          message={getApiErrorMessage(
            error,
            "Could not load the sales report.",
          )}
        />
      ) : isLoading ? (
        <div className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">
          Loading report…
        </div>
      ) : (
        <ReactApexChart
          options={options}
          series={series}
          type="line"
          height={320}
        />
      )}
    </div>
  );
}
