import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import {
  // AmazonIcon,
  // AppleIcon,
  BoxIcon,
  // EnvatoIcon,
  KeyIcon,
  PencilIcon,
  // NetflixIcon,
  // PaypalIcon,
  // SpotifyIcon,
  // TeslaIcon,
  TrashBinIcon,
} from "@/icons";
import { cn } from "@/utils";
import type { DataTableRow } from "./types";
import { capitalize } from "@/utils/helpers";

interface TableRowItemProps {
  item: DataTableRow;
  onEdit?: (item: DataTableRow) => void;
  onDelete?: (item: DataTableRow) => void;
  onResetPassword?: (item: DataTableRow) => void;
  showActionButtons?: (item: DataTableRow) => boolean;
}

const defaultBrand = {
  icon: <BoxIcon className="size-4 text-white" />,
  bgClass: "bg-gray-500 dark:bg-gray-600",
};

export default function TableRowItem({
  item,
  onEdit,
  onDelete,
  onResetPassword,
  showActionButtons,
}: TableRowItemProps) {
  const shouldShowActionButtons = showActionButtons?.(item) ?? true;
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
            {item.name}
          </span>
        </div>
      </TableCell>
      <TableCell className="min-w-44 px-4 py-3 text-start text-sm whitespace-nowrap text-gray-700 dark:text-gray-400">
        {capitalize(item.brand)}
      </TableCell>
      <TableCell className="min-w-44 px-4 py-3 text-start text-sm whitespace-nowrap text-gray-700 dark:text-gray-400">
        {item.date}
      </TableCell>
      <TableCell className="min-w-32 px-4 py-3 text-start text-sm whitespace-nowrap text-gray-700 dark:text-gray-400">
        {item.price}
      </TableCell>
      <TableCell className="min-w-36 px-4 py-3 text-start text-sm whitespace-nowrap text-gray-700 dark:text-gray-400">
        {item.category}
      </TableCell>
      {/* <TableCell className="min-w-28 px-4 py-3 text-start text-sm whitespace-nowrap">
        <Badge
          size="sm"
          color={
            item.status.toLowerCase() === "success"
              ? "success"
              : item.status.toLowerCase() === "pending"
                ? "warning"
                : "error"
          }
        >
          {item.status}
        </Badge>
      </TableCell> */}
      <TableCell className="min-w-16 py-3 pe-5 text-end whitespace-nowrap sm:pe-6">
        <div className="flex items-center justify-end gap-1">
          {shouldShowActionButtons && (
            <>
              {onResetPassword && (
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Reset password"
                  title="Reset password"
                  onClick={() => onResetPassword(item)}
                >
                  <KeyIcon className="size-4" />
                </Button>
              )}
              {onEdit && (
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Edit product"
                  onClick={() => onEdit(item)}
                >
                  <PencilIcon className="size-4" />
                </Button>
              )}
              {onDelete && (
                <Button
                  size="icon-sm"
                  variant="ghost"
                  aria-label="Delete product"
                  className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
                  onClick={() => onDelete(item)}
                >
                  <TrashBinIcon className="size-4" />
                </Button>
              )}
            </>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
