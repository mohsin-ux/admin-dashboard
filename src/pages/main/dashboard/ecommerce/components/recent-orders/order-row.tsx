import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import { capitalize } from "@/utils/helpers";
import type { Product } from "./types";

export interface OrderRowProps {
  order: Product;
}

const categoryLabels: Record<string, string> = {
  laptop: "Laptop",
  watch: "Watch",
  smartphone: "SmartPhone",
  electronics: "Electronics",
  accessories: "Accessories",
};

export default function OrderRow({ order }: OrderRowProps) {
  return (
    <TableRow>
      <TableCell className="py-3">
        <div className="flex items-center gap-3">
          <div className="h-12.5 w-12.5 overflow-hidden rounded-md">
            <img
              src={order.image}
              className="h-12.5 w-12.5 object-cover"
              alt={order.name}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800 dark:text-white/90">
              {order.name}
            </p>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {order.variants} {order.variants === 1 ? "Variant" : "Variants"}
            </span>
          </div>
        </div>
      </TableCell>
      <TableCell className="py-3 text-sm text-gray-500 dark:text-gray-400">
        {categoryLabels[order.category] ?? capitalize(order.category)}
      </TableCell>
      <TableCell className="py-3 text-sm text-gray-500 dark:text-gray-400">
        {order.price}
      </TableCell>
      <TableCell className="py-3 text-sm text-gray-500 dark:text-gray-400">
        <Badge
          size="sm"
          color={
            order.status === "delivered"
              ? "success"
              : order.status === "pending"
                ? "warning"
                : "error"
          }
        >
          {capitalize(order.status)}
        </Badge>
      </TableCell>
    </TableRow>
  );
}
