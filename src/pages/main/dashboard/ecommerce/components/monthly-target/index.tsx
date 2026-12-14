import { useQuery } from "@tanstack/react-query";
import type { ApexOptions } from "apexcharts";
import { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { dashboardApi } from "@/api/dashboard.api";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts";
import CardHeader from "./card-header";
import EditTargetDialog from "./edit-target-dialog";
import { formatMoney, formatMonth } from "./format";
import MonthlyStats from "./monthly-stats";

export default function MonthlyTarget() {
  const { theme } = useTheme();
  const [isEditing, setIsEditing] = useState(false);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["dashboard-target"],
    queryFn: dashboardApi.getTarget,
  });

  const progress = data?.progress ?? 0;
  const hasTarget = (data?.target ?? 0) > 0;
  const monthLabel = data?.month ? formatMonth(data.month) : "this month";

  const series = [Math.min(progress, 100)];
  const options: ApexOptions = {
    colors: ["#465FFF"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "radialBar",
      height: 330,
      sparkline: {
        enabled: true,
      },
    },
    plotOptions: {
      radialBar: {
        startAngle: -90,
        endAngle: 90,
        hollow: {
          size: "74%",
        },
        track: {
          background: theme === "dark" ? "#1E2640" : "#EEF2FF",
          strokeWidth: "100%",
          margin: 5,
        },
        dataLabels: {
          name: {
            show: false,
          },
          value: {
            fontSize: "36px",
            fontWeight: "700",
            offsetY: -35,
            color: theme === "dark" ? "#FFFFFF" : "#1D2939",
            formatter: () => `${Number(progress.toFixed(2))}%`,
          },
        },
      },
    },
    fill: {
      type: "solid",
      opacity: 1,
    },
    stroke: {
      lineCap: "round",
    },
    labels: ["Progress"],
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-white/3">
      <div className="shadow-default flex flex-1 flex-col justify-between rounded-2xl bg-white px-5 pt-5 pb-5 sm:px-6 sm:pt-6 sm:pb-11 dark:bg-gray-900">
        <CardHeader
          monthLabel={monthLabel}
          onEditTarget={() => setIsEditing(true)}
        />

        {isLoading ? (
          <div className="flex h-45 items-center justify-center text-sm text-gray-500 dark:text-gray-400">
            Loading target...
          </div>
        ) : isError ? (
          <div className="flex h-45 flex-col items-center justify-center gap-3">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Could not load the monthly target.
            </p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Retry
            </Button>
          </div>
        ) : !data || !hasTarget ? (
          <div className="flex h-45 flex-col items-center justify-center gap-3 px-4 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Set a monthly target to track your progress.
            </p>
            <Button size="sm" onClick={() => setIsEditing(true)}>
              Set your monthly target
            </Button>
          </div>
        ) : (
          <div>
            <div className="relative">
              <div className="max-h-40 overflow-hidden" id="chartDarkStyle">
                <ReactApexChart
                  options={options}
                  series={series}
                  type="radialBar"
                  height={330}
                />
              </div>
            </div>
            <p className="mx-auto mt-4.5 w-full max-w-95 text-center text-sm text-gray-500 sm:text-base dark:text-gray-400">
              {data.remaining > 0
                ? `You've earned ${formatMoney(data.revenue)} of ${formatMoney(data.target)}. ${formatMoney(data.remaining)} remaining.`
                : `Target reached — ${formatMoney(data.revenue)} earned this month.`}
            </p>
          </div>
        )}
      </div>

      <MonthlyStats
        target={data?.target ?? 0}
        revenue={data?.revenue ?? 0}
        todayRevenue={data?.todayRevenue ?? 0}
      />

      <EditTargetDialog
        isOpen={isEditing}
        currentTarget={data?.target ?? 0}
        onClose={() => setIsEditing(false)}
      />
    </div>
  );
}
