import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { userApi } from "@/api/users.api";
import { ROLES } from "@/constants/roles";
import { PageMeta } from "@/components/shared/page-meta";
import DataTable from "@/components/shared/data-table";
import type {
  DataTableLabels,
  DataTableRow,
} from "@/components/shared/data-table/types";
import { ResetPasswordDialog } from "@/components/shared/reset-password-dialog";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "@/icons";
import { useAuthStore } from "@/store/auth-store";
import type { StoreUser } from "@/types/user.types";
import { DeleteUserDialog } from "./components/delete-user-dialog";
import { UserFormModal } from "./components/user-form-modal";

export default function UsersPage() {
  const user = useAuthStore((state) => state.user);
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<StoreUser | null>(null);
  const [deletingUser, setDeletingUser] = useState<StoreUser | null>(null);
  const [resettingUser, setResettingUser] = useState<StoreUser | null>(null);

  // Role Protection: Kick non-admins out
  // if (user?.role !== "ADMIN") {
  //   return <Navigate to="/" replace />;
  // }

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: userApi.list,
  });

  const findUser = (row: DataTableRow) =>
    users?.find((u) => u.id === String(row.id));

  const handleEdit = (row: DataTableRow) => {
    const target = findUser(row);
    if (!target) return;
    setEditingUser(target);
    setIsModalOpen(true);
  };

  const handleDelete = (row: DataTableRow) => {
    const target = findUser(row);
    if (target) setDeletingUser(target);
  };

  const handleResetPassword = (row: DataTableRow) => {
    const target = findUser(row);
    if (target) setResettingUser(target);
  };

  const showActionButtons = (row: DataTableRow) => {
    const target = findUser(row);
    if (!target || !user) return false;

    // Owners cannot be edited, deleted, or reset from the employee list.
    return target.id !== user.id && target.role?.name !== ROLES.ADMIN;
  };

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
    // status: "Active",
  };

  return (
    <>
      <PageMeta
        title="Employees | Admin Dashboard"
        description="Manage your store staff."
      />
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
          <Button
            size="sm"
            onClick={() => {
              setEditingUser(null);
              setIsModalOpen(true);
            }}
          >
            <PlusIcon className="mr-2 size-4" /> Add Employee
          </Button>
        </div>

        <DataTable
          data={mappedData}
          labels={userLabels}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onResetPassword={handleResetPassword}
          showActionButtons={showActionButtons}
        />

        <UserFormModal
          isOpen={isModalOpen}
          user={editingUser}
          onClose={() => {
            setIsModalOpen(false);
            setEditingUser(null);
          }}
        />

        <DeleteUserDialog
          user={deletingUser}
          onClose={() => setDeletingUser(null)}
        />

        <ResetPasswordDialog
          open={Boolean(resettingUser)}
          onOpenChange={(open) => {
            if (!open) setResettingUser(null);
          }}
          title="Reset employee password"
          description={`Set a temporary password for ${resettingUser?.name ?? "this employee"}. They will be required to change it after signing in.`}
          errorFallback="Failed to reset employee password"
          successMessage="Employee password reset successfully"
          onReset={async (newPassword) => {
            if (!resettingUser) return;
            const message = await userApi.resetPassword(
              resettingUser.id,
              newPassword,
            );
            await queryClient.invalidateQueries({ queryKey: ["users"] });
            return message;
          }}
        />
      </div>
    </>
  );
}
