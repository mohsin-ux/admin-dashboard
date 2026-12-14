export const formatMoney = (value: number, compact = false) =>
  `Rs. ${new Intl.NumberFormat("en", {
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: 0,
  }).format(value)}`;

export const formatMonth = (month: string) =>
  new Intl.DateTimeFormat("en", { month: "long", year: "numeric" }).format(
    new Date(`${month}-01T00:00:00`),
  );
