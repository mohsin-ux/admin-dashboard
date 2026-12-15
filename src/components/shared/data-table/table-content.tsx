import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader as TableHead,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/utils";
import EmptyState from "./empty-state";
import TableRowItem from "./table-row";
import type { DataTableContentProps } from "./types";

export default function DataTableContent({
  table,
  className,
  labels,
  onEdit,
  onDelete,
  onResetPassword,
  showActionButtons,
}: DataTableContentProps) {
  const rows = table.getRowModel().rows;

  return (
    <ScrollArea className={cn("w-full", className)}>
      <Table>
        <TableHead className="border-y border-gray-100 dark:border-gray-800">
          <TableRow>
            <TableCell
              isHeader
              className="h-11 min-w-44 py-3 ps-5 text-start text-sm font-normal text-gray-500 sm:ps-6 dark:text-gray-400"
            >
              {labels.name}
            </TableCell>
            <TableCell
              isHeader
              className="h-11 min-w-44 px-4 py-3 text-start text-sm font-normal text-gray-500 dark:text-gray-400"
            >
              {labels.brand}
            </TableCell>
            <TableCell
              isHeader
              className="h-11 min-w-44 px-4 py-3 text-start text-sm font-normal text-gray-500 dark:text-gray-400"
            >
              {labels.date}
            </TableCell>
            <TableCell
              isHeader
              className="h-11 min-w-32 px-4 py-3 text-start text-sm font-normal text-gray-500 dark:text-gray-400"
            >
              {labels.price}
            </TableCell>
            <TableCell
              isHeader
              className="h-11 min-w-36 px-4 py-3 text-start text-sm font-normal text-gray-500 dark:text-gray-400"
            >
              {labels.category}
            </TableCell>
            {/* <TableCell
              isHeader
              className="h-11 min-w-28 px-4 py-3 text-start text-sm font-normal text-gray-500 dark:text-gray-400"
            >
              {labels.status}
            </TableCell> */}
            <TableCell isHeader className="h-11 min-w-16 py-3 pe-5 sm:pe-6" />
          </TableRow>
        </TableHead>

        <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
          {rows.length > 0 ? (
            rows.map((row) => (
              <TableRowItem
                key={row.original.id}
                item={row.original}
                onEdit={onEdit}
                onDelete={onDelete}
                onResetPassword={onResetPassword}
                showActionButtons={showActionButtons}
              />
            ))
          ) : (
            <EmptyState />
          )}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
