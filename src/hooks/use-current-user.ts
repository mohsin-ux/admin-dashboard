import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/api/auth-api";
import { useAuthStore } from "@/store/auth-store";

export const CURRENT_USER_QUERY_KEY = ["current-user"] as const;

export function useCurrentUser() {
  const setUser = useAuthStore((state) => state.setUser);
  const user = useAuthStore((state) => state.user);

  return useQuery({
    queryKey: CURRENT_USER_QUERY_KEY,
    queryFn: async () => {
      const userData = await authApi.me();
      setUser(userData);
      return userData;
    },
    // Only run if we don't already have a user in Zustand
    enabled: user !== null,
    retry: false,
    staleTime: Infinity,
  });
}
