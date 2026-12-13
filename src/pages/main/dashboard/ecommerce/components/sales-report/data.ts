import {
  format,
  parseISO,
  startOfMonth,
  subMonths,
} from "date-fns";
import type {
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


/** Format the date heading from "2026-12" to "Dec 26" */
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
