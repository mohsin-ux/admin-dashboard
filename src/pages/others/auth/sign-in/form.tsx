import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Link, useNavigate, useSearchParams } from "react-router";
import { CheckCircleIcon, EyeCloseIcon, EyeIcon } from "@/icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query"; // <-- Added
import { toast } from "sonner"; // Assuming you want toasts, or use alert()
import { signInSchema, type SignInFormData } from "./schema";
import { getApiErrorMessage } from "@/api/api";
import { ROLES } from "@/constants/roles";
import { authApi } from "@/api/auth.api"; // <-- Import your API
import { useAuthStore } from "@/store/auth-store"; // <-- Import Zustand
import ErrorAlert from "@/pages/others/ui-elements/alerts/components/error-alert";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function   SignInFormFields() {
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null); // <-- ADD THIS

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const passwordChanged = searchParams.get("changed") === "1";
  const setUser = useAuthStore((state) => state.setUser);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
      keepLoggedIn: false,
    },
    mode: "onTouched",
  });

  // Setup TanStack Query mutation
  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setUser(data.user);
      toast.success("Logged in successfully");

      if (data.user.mustChangePassword) {
        navigate("/change-password", { replace: true });
        return;
      }

      const defaultPath =
        data.user.role?.name === ROLES.INVENTORY_MANAGER
          ? "/products"
          : "/dashboard";
      navigate(defaultPath, { replace: true });
    },
    onError: (error: unknown) => {
      const message = getApiErrorMessage(error, "Something went wrong");
      toast.error(message);
      setApiError(message);
    },
  });

  const handleFormSubmit = (data: SignInFormData) => {
    setApiError(null); // <-- ADD THIS LINE
    loginMutation.mutate({
      email: data.email,
      password: data.password,
    });
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-5"
      noValidate
    >
      {passwordChanged && (
        <Alert variant="success" className="p-4">
          <CheckCircleIcon className="size-5" />
          <AlertTitle>Password updated</AlertTitle>
          <AlertDescription>
            Please sign in with your new password.
          </AlertDescription>
        </Alert>
      )}
      {apiError && <ErrorAlert title="Login Failed" message={apiError} />}
      <Field data-invalid={Boolean(errors.email)}>
        <FieldLabel className="mb-1.5 block">
          Email <span className="text-red-500">*</span>
        </FieldLabel>
        <Input
          {...register("email")}
          type="email"
          placeholder="info@gmail.com"
          aria-invalid={errors.email ? "true" : undefined}
        />
        <FieldError errors={[errors.email]} />
      </Field>

      <Field data-invalid={Boolean(errors.password)}>
        <FieldLabel className="mb-1.5 block">
          Password <span className="text-red-500">*</span>
        </FieldLabel>
        <InputGroup>
          <InputGroupInput
            {...register("password")}
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            aria-invalid={errors.password ? "true" : undefined}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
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
        <FieldError errors={[errors.password]} />
      </Field>

      <div className="flex items-center justify-between">
        <Field orientation="horizontal" className="w-auto items-center gap-3">
          <Controller
            control={control}
            name="keepLoggedIn"
            render={({ field }) => (
              <Checkbox
                id="keep-logged-in"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(Boolean(checked))}
              />
            )}
          />
          <FieldLabel
            htmlFor="keep-logged-in"
            className="text-theme-sm block cursor-pointer font-normal text-gray-700 dark:text-gray-400"
          >
            Keep me logged in
          </FieldLabel>
        </Field>
        <Link
          to="/forgot-password"
          className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
        >
          Forgot password?
        </Link>
      </div>

      <div>
        <Button
          className="w-full"
          size="lg"
          type="submit"
          disabled={isSubmitting || loginMutation.isPending}
        >
          {isSubmitting || loginMutation.isPending
            ? "Signing In..."
            : "Sign In"}
        </Button>
      </div>
    </form>
  );
}
