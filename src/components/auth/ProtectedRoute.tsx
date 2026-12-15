import { Navigate, Outlet, useLocation } from "react-router";
import { useAuthStore } from "@/store/auth-store";

export function ProtectedRoute() {
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  // If no user is in Zustand, kick them to signin
  if (!user) {
    return <Navigate to="/signin" replace state={{ from: location }} />;
  }

  // Forced password change before using the app
  if (user.mustChangePassword) {
    return <Navigate to="/change-password" replace />;
  }

  // If they are logged in, render the child routes
  return <Outlet />;
}
