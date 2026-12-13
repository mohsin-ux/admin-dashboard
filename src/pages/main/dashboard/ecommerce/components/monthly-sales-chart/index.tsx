import { ScrollArea } from "@/components/ui/scroll-area";
import { useTheme } from "@/contexts";
import { useQuery } from "@tanstack/react-query";
import type { ApexOptions } from "apexcharts";
import { useMemo, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { dashboardApi } from "@/api/dashboard.api";
import type { ReportGranularity } from "@/types/dashboard.types";
import CardHeader from "./card-header";
import { formatPeriodLabel } from "../sales-report/data";

export default function MonthlySalesChart() {
  const { theme } = useTheme();
  const [granularity, setGranularity] = useState<ReportGranularity>("month");

  const { data = [] } = useQuery({
    queryKey: ["dashboard-report", granularity],
    queryFn: () => dashboardApi.getReport({ granularity }),
  });

  const points = useMemo(
    () => [...data].sort((a, b) => a.period.localeCompare(b.period)),
    [data],
  );
  const total = points.reduce((sum, point) => sum + point.salesCount, 0);

  const options: ApexOptions = {
    colors: ["#465FFF"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 200,
      toolbar: {
        show: false,
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "38%",
        borderRadius: 8,
        borderRadiusApplication: "around",
        dataLabels: {
          position: "top",
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: (val: number) => (val > 0 ? `${val.toFixed(1)}%` : ""),
      offsetY: -20,
      style: {
        fontSize: "12px",
        fontFamily: "Outfit, sans-serif",
        fontWeight: 400,
        colors: [theme === "dark" ? "#94A3B8" : "#364153"],
      },
      dropShadow: {
        enabled: false,
      },
    },
    stroke: {
      show: false,
    },
    xaxis: {
      categories: points.map((point) =>
        formatPeriodLabel(point.period, granularity, "en"),
      ),
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          colors: theme === "dark" ? "#94A3B8" : "#364153",
          fontFamily: "Outfit, sans-serif",
        },
      },
    },
    legend: {
      show: false,
    },
    yaxis: {
      min: 0,
      tickAmount: 4,
      labels: {
        show: true,
      },
    },
    grid: {
      borderColor: theme === "dark" ? "#1E2640" : "#F3F4F6",
      strokeDashArray: 0,
      padding: {
        left: -10,
        right: 0,
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
      xaxis: {
        lines: {
          show: false,
        },
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        type: "vertical",
        shadeIntensity: 1,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100],
        colorStops: [
          {
            offset: 0,
            color: "#7592FF",
            opacity: 1,
          },
          {
            offset: 100,
            color: "#465FFF",
            opacity: 1,
          },
        ],
      },
    },
    tooltip: {
      x: {
        show: false,
      },
      y: {
        formatter: (val: number) => `${val.toFixed(1)}%`,
      },
    },
  };
  const series = [
    {
      name: "Sales %",
      data: points.map((point) =>
        total ? Number(((point.salesCount / total) * 100).toFixed(1)) : 0,
      ),
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 sm:pb-5 dark:border-gray-800 dark:bg-white/3">
      <CardHeader
        granularity={granularity}
        onGranularityChange={setGranularity}
      />

      <ScrollArea className="max-w-full">
        <div className="min-w-162.5 xl:min-w-full">
          <ReactApexChart
            options={options}
            series={series}
            type="bar"
            height={370}
          />
        </div>
      </ScrollArea>
    </div>
  );
}
