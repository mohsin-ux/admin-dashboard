import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { OctagonAlertIcon } from "@/icons";

interface ErrorAlertProps {
  title?: string;
  message?: string;
}

export default function ErrorAlert({
  title = "Error",
  message = "Something went wrong. Please try again.",
}: ErrorAlertProps) {
  return (
    <div className="space-y-4">
      <Alert variant="destructive" className="p-4">
        <OctagonAlertIcon className="size-5" />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </Alert>
    </div>
  );
}
