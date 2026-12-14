import { formatMoney } from "./format";

interface StatProps {
  label: string;
  value: string;
}

function Stat({ label, value }: StatProps) {
  return (
    <div>
      <p className="mb-1 text-center text-xs text-gray-500 sm:text-sm dark:text-gray-400">
        {label}
      </p>
      <p className="text-center text-base font-semibold text-gray-800 sm:text-lg dark:text-white/90">
        {value}
      </p>
    </div>
  );
}

interface MonthlyStatsProps {
  target: number;
  revenue: number;
  todayRevenue: number;
}

export default function MonthlyStats({
  target,
  revenue,
  todayRevenue,
}: MonthlyStatsProps) {
  return (
    <div className="flex items-center justify-center gap-5 px-6 py-3.5 sm:gap-8 sm:py-5">
      <Stat label="Target" value={formatMoney(target)} />
      <div className="h-7 w-px bg-gray-200 dark:bg-gray-800" />
      <Stat label="Revenue" value={formatMoney(revenue)} />
      <div className="h-7 w-px bg-gray-200 dark:bg-gray-800" />
      <Stat label="Today" value={formatMoney(todayRevenue)} />
    </div>
  );
}
