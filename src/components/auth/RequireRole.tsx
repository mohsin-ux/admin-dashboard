import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "@/store/auth-store";

interface RequireRoleProps {
  allowed: string[];
}

export function RequireRole({ allowed }: RequireRoleProps) {
  const user = useAuthStore((state) => state.user);
  const role = user?.role?.name;

  if (!role || !allowed.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
