import {
  eachDayOfInterval,
  format,
  parseISO,
  startOfMonth,
  subMonths,
} from "date-fns";
import type {
  DashboardReportPoint,
  ReportGranularity,
} from "@/types/dashboard.types";

export const toDateInputValue = (date: Date) => format(date, "yyyy-MM-dd");

/** Mirrors the API defaults: current month for daily, last 12 months for monthly. */
export function getDefaultReportRange(granularity: ReportGranularity) {
  const today = new Date();
  const from =
    granularity === "month"
      ? startOfMonth(subMonths(today, 11))
      : startOfMonth(today);

  return { from: toDateInputValue(from), to: toDateInputValue(today) };
}

/** Daily reports only include days with sales, so zero-fill for a continuous chart. */
export function fillDailyReport(
  points: DashboardReportPoint[],
  from: string,
  to: string,
): DashboardReportPoint[] {
  const byPeriod = new Map(points.map((point) => [point.period, point]));

  return eachDayOfInterval({ start: parseISO(from), end: parseISO(to) }).map(
    (date) => {
      const period = format(date, "yyyy-MM-dd");
      return (
        byPeriod.get(period) ?? {
          period,
          revenue: 0,
          itemsSold: 0,
          profit: 0,
          salesCount: 0,
        }
      );
    },
  );
}

/** API returns newest first; charts need chronological order. */
export function sortMonthlyReport(
  points: DashboardReportPoint[],
): DashboardReportPoint[] {
  return [...points].sort((a, b) => a.period.localeCompare(b.period));
}

export function formatPeriodLabel(
  period: string,
  granularity: ReportGranularity,
  locale: string,
) {
  const date = parseISO(granularity === "month" ? `${period}-01` : period);

  return new Intl.DateTimeFormat(locale, {
    ...(granularity === "month"
      ? { month: "short", year: "2-digit" }
      : { day: "numeric", month: "short" }),
  }).format(date);
}
