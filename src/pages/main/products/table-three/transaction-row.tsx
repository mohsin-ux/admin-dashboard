import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import {
  // AmazonIcon,
  // AppleIcon,
  BoxIcon,
  // EnvatoIcon,
  HorizontalDotsIcon,
  // NetflixIcon,
  // PaypalIcon,
  // SpotifyIcon,
  // TeslaIcon,
} from "@/icons";
import { cn } from "@/utils";
import type { Transaction } from "./types";

interface TransactionRowProps {
  transaction: Transaction;
}

const defaultBrand = {
  icon: <BoxIcon className="size-4 text-white" />,
  bgClass: "bg-gray-500 dark:bg-gray-600",
};

export default function TransactionRow({ transaction }: TransactionRowProps) {
  const brand = defaultBrand;

  return (
    <TableRow className="h-16 border-b border-gray-100 dark:border-gray-800">
      <TableCell className="min-w-44 py-3 ps-5 text-start sm:ps-6">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full",
              brand.bgClass,
            )}
          >
            {brand.icon}
          </div>
          <span className="text-sm font-medium whitespace-nowrap text-gray-800 dark:text-white/90">
            {transaction.name}
          </span>
        </div>
      </TableCell>
      <TableCell className="min-w-44 px-4 py-3 text-start text-sm whitespace-nowrap text-gray-700 dark:text-gray-400">
        {transaction.brand}
      </TableCell>
      <TableCell className="min-w-32 px-4 py-3 text-start text-sm whitespace-nowrap text-gray-700 dark:text-gray-400">
        {transaction.price}
      </TableCell>
      <TableCell className="min-w-36 px-4 py-3 text-start text-sm whitespace-nowrap text-gray-700 dark:text-gray-400">
        {transaction.category}
      </TableCell>
      <TableCell className="min-w-28 px-4 py-3 text-start text-sm whitespace-nowrap">
        <Badge
          size="sm"
          color={
            transaction.status.toLowerCase() === "success"
              ? "success"
              : transaction.status.toLowerCase() === "pending"
                ? "warning"
                : "error"
          }
        >
          {transaction.status}
        </Badge>
      </TableCell>
      <TableCell className="min-w-16 py-3 pe-5 text-end whitespace-nowrap sm:pe-6">
        <Button size="icon-sm" variant="ghost" aria-label="More options">
          <HorizontalDotsIcon className="size-5" />
        </Button>
      </TableCell>
    </TableRow>
  );
}
