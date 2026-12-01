import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "@/api/users.api";
import DataTable from "@/components/shared/data-table";
import type {
  DataTableLabels,
  DataTableRow,
} from "@/components/shared/data-table/types";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@/icons";
import { UserFormModal } from "./components/user-form-modal";
import { useAuthStore } from "@/store/auth-store";
import { Navigate } from "react-router";

export default function UsersPage() {
  const user = useAuthStore((state) => state.user);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();

  // Role Protection: Kick non-admins out
  // if (user?.role !== "ADMIN") {
  //   return <Navigate to="/" replace />;
  // }

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: userApi.list,
  });

  const deleteMutation = useMutation({
    mutationFn: userApi.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  if (isLoading)
    return <div className="p-6 text-gray-500">Loading users...</div>;

  // Map DB data to Table format
  const mappedData: DataTableRow[] =
    users?.map((u) => ({
      id: u.id,
      name: u.name,
      brand: u.email,
      date: new Date(u.createdAt).toLocaleDateString(),
      price: u.phone || "No phone",
      category: u.role?.name || "UNKNOWN",
      status: "Success",
    })) || [];

  const userLabels: DataTableLabels = {
    name: "Employee Name",
    brand: "Email Address",
    date: "Date Joined",
    price: "Phone",
    category: "Role",
    status: "Active",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
            Employees
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Manage your store staff
          </p>
        </div>
        <Button size="sm" onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="mr-2 size-4" /> Add Employee
        </Button>
      </div>

      <DataTable data={mappedData} labels={userLabels} />

      <UserFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
