import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getApiErrorMessage } from "@/api/api";
import { dashboardApi } from "@/api/dashboard.api";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface EditTargetDialogProps {
  isOpen: boolean;
  currentTarget: number;
  onClose: () => void;
}

export default function EditTargetDialog({
  isOpen,
  currentTarget,
  onClose,
}: EditTargetDialogProps) {
  const queryClient = useQueryClient();
  const [target, setTarget] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTarget(currentTarget > 0 ? String(currentTarget) : "");
    setError(null);
  }, [isOpen, currentTarget]);

  const saveMutation = useMutation({
    mutationFn: (value: number) => dashboardApi.updateTarget(value),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["dashboard-target"] });
      toast.success("Monthly target updated");
      onClose();
    },
    onError: (err: unknown) => {
      const message = getApiErrorMessage(err, "Failed to update target");
      setError(message);
      toast.error(message);
    },
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const value = Number(target);

    if (!Number.isFinite(value) || value <= 0) {
      setError("Target must be greater than 0.");
      return;
    }

    setError(null);
    saveMutation.mutate(value);
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Edit Monthly Target</DialogTitle>
          <DialogDescription>
            Set the revenue target for the current month.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div>
            <Label className="mb-2">Target amount</Label>
            <Input
              type="number"
              min={1}
              value={target}
              onChange={(event) => setTarget(event.target.value)}
              placeholder="e.g. 25000"
              required
            />
          </div>

          <DialogFooter className="mt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saveMutation.isPending}>
              {saveMutation.isPending ? "Saving..." : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
