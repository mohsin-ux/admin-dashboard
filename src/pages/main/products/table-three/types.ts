import type { Table } from "@tanstack/react-table";
import type { tableThreeFeatures } from "./utils";

export type TransactionStatus = "Success" | "Pending" | "Failed";

export type TransactionBrand =
  "paypal" | "apple" | "netflix" | "tesla" | "amazon" | "spotify" | "envato";

export interface Transaction {
  id: string | number;
  name: string;
  brand: string;
  date: string;
  price: string;
  category: string;
  status: TransactionStatus;
}

export interface TableThreeLabels {
  name: string;
  brand: string;
  price: string;
  category: string;
  status: string;
}

export interface TableThreeProps {
  data?: Transaction[];
  className?: string;
  itemsPerPage?: number;
  labels: TableThreeLabels;
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (transaction: Transaction) => void;
}

export interface TransactionTableProps {
  table: Table<typeof tableThreeFeatures, Transaction>;
  className?: string;
  labels: TableThreeLabels;
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (transaction: Transaction) => void;
}
