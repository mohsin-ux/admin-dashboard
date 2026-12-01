import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userApi } from "@/api/users.api";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/api/api";

import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import { GlobeIcon } from "@/icons/globe";
import ErrorAlert from "@/pages/others/ui-elements/alerts/components/error-alert";

interface UserFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UserFormModal({ isOpen, onClose }: UserFormModalProps) {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [roleName, setRoleName] = useState("SALESMAN"); // Default role
  const [apiError, setApiError] = useState<string | null>(null);

  const createMutation = useMutation({
    mutationFn: userApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Employee created successfully");
      onClose();
      setName("");
      setEmail("");
      setPassword("");
      setPhone("");
      setRoleName("SALESMAN");
      setApiError(null);
    },
    onError: (error: unknown) => {
      const message = getApiErrorMessage(error, "Failed to create employee");
      toast.error(message);
      setApiError(message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    createMutation.mutate({ name, email, password, phone, roleName });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-[500px] rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-800">
        <h2 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white/90">
          Add New Employee
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {apiError && (
            <ErrorAlert title="Failed to Add Employee" message={apiError} />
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
            <FieldLabel className="mb-1.5 block">Password</FieldLabel>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Field>
          <Field>
            <FieldLabel className="mb-1.5 block">Phone (Optional)</FieldLabel>
            <PhoneInput
              placeholder="Enter phone number"
              value={phone}
              onChange={(value) => setPhone(value ?? "")}
              internationalIcon={GlobeIcon}
            />
          </Field>
          <Field>
            <FieldLabel className="mb-1.5 block">Role</FieldLabel>
            <select
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-brand-500 dark:border-gray-700 dark:text-white/90"
            >
              <option value="SALESMAN">Salesman</option>
              <option value="INVENTORY_MANAGER">Inventory Manager</option>
            </select>
          </Field>

          <div className="mt-6 flex justify-end gap-3">
            <Button variant="outline" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending ? "Saving..." : "Save Employee"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
