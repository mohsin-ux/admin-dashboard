import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "@/api/users.api";
import { ROLES } from "@/constants/roles";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/api/api";

import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import { EyeCloseIcon, EyeIcon } from "@/icons";
import { GlobeIcon } from "@/icons/globe";
import ErrorAlert from "@/pages/others/ui-elements/alerts/components/error-alert";
import type { CreateUserPayload, StoreUser } from "@/types/user.types";

interface UserFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: StoreUser | null;
}

export function UserFormModal({ isOpen, onClose, user }: UserFormModalProps) {
  const queryClient = useQueryClient();
  const isEditing = Boolean(user);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [roleName, setRoleName] = useState<string>(ROLES.SALESMAN); // Default role
  const [apiError, setApiError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
    setPassword("");
    setPhone(user?.phone ?? "");
    setRoleName(user?.role?.name ?? ROLES.SALESMAN);
    setApiError(null);
    setShowPassword(false);
  }, [isOpen, user]);

  const saveMutation = useMutation({
    mutationFn: (payload: CreateUserPayload) =>
      user ? userApi.update(user.id, payload) : userApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success(
        isEditing
          ? "Employee updated successfully"
          : "Employee created successfully",
      );
      onClose();
    },
    onError: (error: unknown) => {
      const message = getApiErrorMessage(
        error,
        `Failed to ${isEditing ? "update" : "create"} employee`,
      );
      toast.error(message);
      setApiError(message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    const payload: CreateUserPayload = {
      name,
      email,
      phone: phone || undefined,
      roleName,
    };

    // Only send the password when one was typed (required on create, optional on edit).
    if (password.trim()) {
      payload.password = password.trim();
    } else if (!isEditing) {
      setApiError("Password is required");
      return;
    }

    saveMutation.mutate(payload);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-[500px] rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
        <h2 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white/90">
          {isEditing ? "Edit Employee" : "Add New Employee"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {apiError && (
            <ErrorAlert
              title={
                isEditing
                  ? "Failed to Update Employee"
                  : "Failed to Add Employee"
              }
              message={apiError}
            />
          )}
          <Field>
            <FieldLabel className="mb-1.5 block">Full Name</FieldLabel>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </Field>
          <Field>
            <FieldLabel className="mb-1.5 block">Email</FieldLabel>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Field>
          <Field>
            <FieldLabel className="mb-1.5 block">
              Password {isEditing ? "(leave blank to keep current)" : ""}
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isEditing ? "••••••••" : undefined}
                required={!isEditing}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  size="icon-xs"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-gray-500 dark:text-gray-400"
                >
                  {showPassword ? (
                    <EyeIcon className="fill-current" />
                  ) : (
                    <EyeCloseIcon className="fill-current" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </Field>
          <Field>
            <FieldLabel className="mb-1.5 block">Phone (Optional)</FieldLabel>
            <PhoneInput
              placeholder="Enter phone number"
              value={phone || undefined}
              onChange={(value) => setPhone(value ?? "")}
              internationalIcon={GlobeIcon}
            />
          </Field>
          <Field>
            <FieldLabel className="mb-1.5 block">Role</FieldLabel>
            <select
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-brand-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            >
              <option
                value={ROLES.SALESMAN}
                className="bg-white text-gray-800 dark:bg-gray-900 dark:text-white/90"
              >
                Salesman
              </option>
              <option
                value={ROLES.INVENTORY_MANAGER}
                className="bg-white text-gray-800 dark:bg-gray-900 dark:text-white/90"
              >
                Inventory Manager
              </option>
            </select>
          </Field>

          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Save Employee"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
