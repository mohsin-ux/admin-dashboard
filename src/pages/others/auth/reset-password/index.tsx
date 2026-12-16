import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useSearchParams } from "react-router";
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
import { resetPasswordSchema, type ResetPasswordFormData } from "./schema";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  // Read the one-time token once; it is never logged or persisted.
  const [token] = useState(() => searchParams.get("token") ?? "");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const clearUser = useAuthStore((state) => state.clearUser);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onTouched",
  });

  // Drop the token from the address bar so it does not linger in history.
  useEffect(() => {
    if (!searchParams.has("token")) return;
    navigate("/reset-password", { replace: true });
  }, [navigate, searchParams]);

  const resetPasswordMutation = useMutation({
    mutationFn: authApi.resetPassword,
    onSuccess: (data) => {
      toast.success(
        data?.message ?? "Password reset successfully. Please log in.",
      );
      clearUser();
      queryClient.clear();
      navigate("/signin?changed=1", { replace: true });
    },
    onError: (error: unknown) => {
      setErrorMessage(
        getApiErrorMessage(
          error,
          "We could not reset your password. Please try again.",
        ),
      );
    },
  });

  if (!token) {
    return (
      <div className="flex w-full flex-1 flex-col lg:w-1/2">
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
          <div className="mb-5 sm:mb-8">
            <h1 className="sm:text-title-md mb-2 text-title-sm font-semibold text-gray-800 dark:text-white/90">
              Reset Password
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              This password reset link is invalid or has expired.
            </p>
          </div>

          <Alert variant="destructive" className="p-4">
            <AlertTitle>Invalid or expired link</AlertTitle>
            <AlertDescription>
              Reset links can only be used once and expire after 15 minutes.
              Request a new link to continue.
            </AlertDescription>
          </Alert>

          <div className="mt-5 space-y-3 text-center text-sm">
            <p>
              <Link
                to="/forgot-password"
                className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
              >
                Request a new reset link
              </Link>
            </p>
            <p>
              <Link
                to="/signin"
                className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
              >
                Back to login
              </Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const isLinkError = errorMessage
    ? /invalid|expired/i.test(errorMessage)
    : false;

  return (
    <div className="flex w-full flex-1 flex-col lg:w-1/2">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
        <div className="mb-5 sm:mb-8">
          <h1 className="sm:text-title-md mb-2 text-title-sm font-semibold text-gray-800 dark:text-white/90">
            Reset Password
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Choose a new password. You will be signed out of every device after
            resetting it.
          </p>
        </div>

        <form
          onSubmit={handleSubmit((data) =>
            resetPasswordMutation.mutate({
              token,
              newPassword: data.newPassword,
            }),
          )}
          className="space-y-5"
          noValidate
        >
          {errorMessage && (
            <Alert variant="destructive" className="p-4">
              <AlertTitle>Could not reset password</AlertTitle>
              <AlertDescription>
                {errorMessage}
                {isLinkError && (
                  <span className="mt-2 block">
                    <Link
                      to="/forgot-password"
                      className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                    >
                      Request a new reset link
                    </Link>
                  </span>
                )}
              </AlertDescription>
            </Alert>
          )}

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
            disabled={resetPasswordMutation.isPending}
          >
            {resetPasswordMutation.isPending
              ? "Resetting..."
              : "Reset Password"}
          </Button>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            <Link
              to="/signin"
              className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
            >
              Back to login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
