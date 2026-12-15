import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getApiErrorMessage } from "@/api/api";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { CheckCircleIcon, CopyIcon, RegenerateIcon } from "@/icons";

interface ResetPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  onReset: (newPassword: string) => Promise<string | void>;
  successMessage?: string;
  errorFallback?: string;
}

function generateTempPassword() {
  return crypto.randomUUID().replace(/-/g, "").slice(0, 12);
}

export function ResetPasswordDialog({
  open,
  onOpenChange,
  title,
  description,
  onReset,
  successMessage = "Password reset successfully",
  errorFallback = "Failed to reset password",
}: ResetPasswordDialogProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!open) return;
    setPassword(generateTempPassword());
    setError(null);
    setIsSuccess(false);
  }, [open]);

  const resetMutation = useMutation({
    mutationFn: () => onReset(password),
    onSuccess: (message) => {
      setIsSuccess(true);
      toast.success(message || successMessage);
    },
    onError: (mutationError: unknown) => {
      const message = getApiErrorMessage(mutationError, errorFallback);
      setError(message);
      toast.error(message);
    },
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (password.length < 8 || password.length > 32) {
      setError("Password must be between 8 and 32 characters");
      return;
    }

    resetMutation.mutate();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(password);
      toast.success("Temporary password copied");
    } catch {
      toast.error("Could not copy password");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="space-y-4">
            <Alert variant="success" className="p-4">
              <CheckCircleIcon className="size-5" />
              <AlertTitle>{successMessage}</AlertTitle>
              <AlertDescription>
                Share this temporary password now. It will not be shown again.
              </AlertDescription>
            </Alert>

            <Field>
              <FieldLabel className="mb-1.5 block">
                Temporary password
              </FieldLabel>
              <InputGroup>
                <InputGroupInput
                  value={password}
                  readOnly
                  aria-label="Temporary password"
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="button"
                    size="icon-xs"
                    aria-label="Copy temporary password"
                    onClick={handleCopy}
                  >
                    <CopyIcon className="size-4" />
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <Alert variant="destructive" className="p-4">
                <AlertTitle>Could not reset password</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Field>
              <FieldLabel className="mb-1.5 block">
                Temporary password
              </FieldLabel>
              <InputGroup>
                <InputGroupInput
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  maxLength={32}
                  aria-label="Temporary password"
                  aria-invalid={error ? "true" : undefined}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    type="button"
                    size="icon-xs"
                    aria-label="Generate a new temporary password"
                    title="Generate a new temporary password"
                    onClick={() => {
                      setPassword(generateTempPassword());
                      setError(null);
                    }}
                  >
                    <RegenerateIcon className="size-4" />
                  </InputGroupButton>
                  <InputGroupButton
                    type="button"
                    size="icon-xs"
                    aria-label="Copy temporary password"
                    onClick={handleCopy}
                  >
                    <CopyIcon className="size-4" />
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              <p className="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                8–32 characters. The user must change it after signing in.
              </p>
            </Field>

            <DialogFooter className="mt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={resetMutation.isPending}>
                {resetMutation.isPending ? "Resetting..." : "Reset Password"}
              </Button>
            </DialogFooter>
          </form>
        )}

        {isSuccess && (
          <DialogFooter className="mt-2">
            <Button type="button" onClick={() => onOpenChange(false)}>
              Done
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
