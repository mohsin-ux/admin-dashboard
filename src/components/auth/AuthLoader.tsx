import { useCurrentUser } from "@/hooks/use-current-user";
import { Navigate } from "react-router";

export function AuthLoader({ children }: { children: React.ReactNode }) {
  const { isLoading, isError } = useCurrentUser();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  // If the API fails (no cookie / expired), we just render the app.
  // The ProtectedRoute will catch it and redirect to /signin.
  return <>{children}</>;
}
