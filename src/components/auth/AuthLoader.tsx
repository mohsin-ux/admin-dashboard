import { Spinner } from "@/components/ui/spinner";
import { useCurrentUser } from "@/hooks/use-current-user";

export function AuthLoader({ children }: { children: React.ReactNode }) {
  const { isLoading } = useCurrentUser();

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 h-screen items-center justify-center">
        <Spinner className="size-20 text-brand-500" />
        <p className="text-white text-2xl">Loading ....</p>
      </div>
    );
  }

  // If the API fails (no cookie / expired), we just render the app.
  // The ProtectedRoute will catch it and redirect to /signin.
  return <>{children}</>;
}
