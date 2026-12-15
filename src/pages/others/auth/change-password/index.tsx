import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useForm } from "react-hook-form";
import { Navigate, useNavigate } from "react-router";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/api/api";
import { authApi } from "@/api/auth.api";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { EyeCloseIcon, EyeIcon } from "@/icons";
import { useAuthStore } from "@/store/auth-store";
import { changePasswordSchema, type ChangePasswordFormData } from "./schema";

export default function ChangePassword() {
  const user = useAuthStore((state) => state.user);
  const clearUser = useAuthStore((state) => state.clearUser);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isDone, setIsDone] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  const changePasswordMutation = useMutation({
    mutationFn: authApi.changePassword,
    onSuccess: () => {
      setIsDone(true);
      navigate("/signin?changed=1", { replace: true });
      queryClient.clear();
      clearUser();
      toast.success("Password changed. Please log in again.");
    },
    onError: (error: unknown) => {
      const message = getApiErrorMessage(error, "Could not change password");
      if (
        axios.isAxiosError(error) &&
        error.response?.status === 401 &&
        message.toLowerCase().includes("current password")
      ) {
        setError("currentPassword", { type: "server", message });
      } else {
        setError("root", { message });
      }
    },
  });

  if (!user && !isDone) {
    return <Navigate to="/signin" replace />;
  }

  return (
    <div className="flex w-full flex-1 flex-col lg:w-1/2">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
        <div className="mb-5 sm:mb-8">
          <h1 className="sm:text-title-md mb-2 text-title-sm font-semibold text-gray-800 dark:text-white/90">
            Change Password
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {user?.mustChangePassword
              ? "You must change your password before continuing."
              : "Update your account password. You will be signed out after changing it."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit((data) =>
            changePasswordMutation.mutate({
              currentPassword: data.currentPassword,
              newPassword: data.newPassword,
            }),
          )}
          className="space-y-5"
          noValidate
        >
          {errors.root && (
            <Alert variant="destructive" className="p-4">
              <AlertTitle>Could not change password</AlertTitle>
              <AlertDescription>{errors.root.message}</AlertDescription>
            </Alert>
          )}

          <Field data-invalid={Boolean(errors.currentPassword)}>
            <FieldLabel className="mb-1.5 block">
              Current password <span className="text-red-500">*</span>
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...register("currentPassword")}
                type={showCurrentPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your current password"
                aria-invalid={errors.currentPassword ? "true" : undefined}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  size="icon-xs"
                  onClick={() => setShowCurrentPassword((prev) => !prev)}
                  aria-label={
                    showCurrentPassword ? "Hide password" : "Show password"
                  }
                  className="text-gray-500 dark:text-gray-400"
                >
                  {showCurrentPassword ? (
                    <EyeIcon className="fill-current" />
                  ) : (
                    <EyeCloseIcon className="fill-current" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.currentPassword]} />
          </Field>

          <Field data-invalid={Boolean(errors.newPassword)}>
            <FieldLabel className="mb-1.5 block">
              New password <span className="text-red-500">*</span>
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...register("newPassword")}
                type={showNewPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="8–32 characters"
                aria-invalid={errors.newPassword ? "true" : undefined}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  size="icon-xs"
                  onClick={() => setShowNewPassword((prev) => !prev)}
                  aria-label={
                    showNewPassword ? "Hide password" : "Show password"
                  }
                  className="text-gray-500 dark:text-gray-400"
                >
                  {showNewPassword ? (
                    <EyeIcon className="fill-current" />
                  ) : (
                    <EyeCloseIcon className="fill-current" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.newPassword]} />
          </Field>

          <Field data-invalid={Boolean(errors.confirmPassword)}>
            <FieldLabel className="mb-1.5 block">
              Confirm password <span className="text-red-500">*</span>
            </FieldLabel>
            <InputGroup>
              <InputGroupInput
                {...register("confirmPassword")}
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Repeat your new password"
                aria-invalid={errors.confirmPassword ? "true" : undefined}
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="button"
                  size="icon-xs"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  className="text-gray-500 dark:text-gray-400"
                >
                  {showConfirmPassword ? (
                    <EyeIcon className="fill-current" />
                  ) : (
                    <EyeCloseIcon className="fill-current" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldError errors={[errors.confirmPassword]} />
          </Field>

          <Button
            className="w-full"
            size="lg"
            type="submit"
            disabled={isSubmitting || changePasswordMutation.isPending}
          >
            {isSubmitting || changePasswordMutation.isPending
              ? "Updating..."
              : "Change Password"}
          </Button>
        </form>
      </div>
    </div>
  );
}
