import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router";
import { isPublicAuthPath } from "@/api/api";
import { authApi } from "@/api/auth.api";
import { useAuthStore } from "@/store/auth-store";

export const CURRENT_USER_QUERY_KEY = ["current-user"] as const;

export function useCurrentUser() {
  const setUser = useAuthStore((state) => state.setUser);
  const user = useAuthStore((state) => state.user);
  const { pathname } = useLocation();
  const isPublicAuthPage = isPublicAuthPath(pathname);

  return useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: async () => {
      const userData = await authApi.me();
      setUser(userData);
      return userData;
    },
    // Restore the session on boot, but never on the public auth pages.
    enabled: !user && !isPublicAuthPage,
    retry: false,
    staleTime: 0,
  });
}
