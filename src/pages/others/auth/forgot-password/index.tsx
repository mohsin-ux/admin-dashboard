import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { getApiErrorMessage } from "@/api/api";
import { authApi } from "@/api/auth.api";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { CheckCircleIcon } from "@/icons";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "./schema";

const RESEND_COOLDOWN_SECONDS = 60;

export default function ForgotPassword() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
    mode: "onTouched",
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: authApi.forgotPassword,
    onSuccess: (_data, variables) => {
      setSubmittedEmail(variables.email);
      setCooldown(RESEND_COOLDOWN_SECONDS);
    },
  });

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = window.setTimeout(() => {
      setCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [cooldown]);

  const isSent = submittedEmail !== null;
  const errorMessage = forgotPasswordMutation.isError
    ? getApiErrorMessage(
        forgotPasswordMutation.error,
        "We could not send the reset email. Please try again.",
      )
    : null;

  return (
    <div className="flex w-full flex-1 flex-col lg:w-1/2">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
        <div className="mb-5 sm:mb-8">
          <h1 className="sm:text-title-md mb-2 text-title-sm font-semibold text-gray-800 dark:text-white/90">
            Forgot Password
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {isSent
              ? "If an eligible account exists, a reset link has been sent."
              : "Enter your email address and we'll send you a link to reset your password."}
          </p>
        </div>

        {errorMessage && (
          <Alert variant="destructive" className="mb-5 p-4">
            <AlertTitle>Could not send reset email</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}

        {isSent ? (
          <div className="space-y-5">
            <Alert variant="success" className="p-4">
              <CheckCircleIcon className="size-5" />
              <AlertTitle>Check your inbox</AlertTitle>
              <AlertDescription>
                The reset link expires in 15 minutes. If you don't see the
                email, check your spam folder.
              </AlertDescription>
            </Alert>

            <Button
              type="button"
              variant="outline"
              size="lg"
              className="w-full"
              disabled={cooldown > 0 || forgotPasswordMutation.isPending}
              onClick={() =>
                forgotPasswordMutation.mutate({ email: submittedEmail ?? "" })
              }
            >
              {forgotPasswordMutation.isPending
                ? "Sending..."
                : cooldown > 0
                  ? `Resend email in ${cooldown}s`
                  : "Resend email"}
            </Button>

            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              <Link
                to="/signin"
                className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
              >
                Back to login
              </Link>
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit((data) =>
              forgotPasswordMutation.mutate({ email: data.email }),
            )}
            className="space-y-5"
            noValidate
          >
            <Field data-invalid={Boolean(errors.email)}>
              <FieldLabel className="mb-1.5 block">
                Email <span className="text-red-500">*</span>
              </FieldLabel>
              <Input
                {...register("email")}
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={errors.email ? "true" : undefined}
              />
              <FieldError errors={[errors.email]} />
            </Field>

            <Button
              className="w-full"
              size="lg"
              type="submit"
              disabled={forgotPasswordMutation.isPending}
            >
              {forgotPasswordMutation.isPending
                ? "Sending..."
                : "Send Reset Link"}
            </Button>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              Employees: ask your store owner to reset your password.
            </p>

            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              <Link
                to="/signin"
                className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
              >
                Back to login
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
