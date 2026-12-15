import type { Table } from "@tanstack/react-table";
import type { dataTableFeatures } from "./utils";

export interface DataTableRow {
  id: string | number;
  name: string;
  brand: string;
  date: string;
  price: string;
  category: string;
  // status: string;
}

export interface DataTableLabels {
  name: string;
  brand: string;
  date: string;
  price: string;
  category: string;
  // status: string;
}

export interface DataTableProps {
  data?: DataTableRow[];
  className?: string;
  itemsPerPage?: number;
  labels: DataTableLabels;
  title?: string;
  onEdit?: (row: DataTableRow) => void;
  onDelete?: (row: DataTableRow) => void;
  onResetPassword?: (row: DataTableRow) => void;
  showActionButtons?: (row: DataTableRow) => boolean;
}

export interface DataTableContentProps {
  table: Table<typeof dataTableFeatures, DataTableRow>;
  className?: string;
  labels: DataTableLabels;
  title?: string;
  onEdit?: (row: DataTableRow) => void;
  onDelete?: (row: DataTableRow) => void;
  onResetPassword?: (row: DataTableRow) => void;
  showActionButtons?: (row: DataTableRow) => boolean;
}
