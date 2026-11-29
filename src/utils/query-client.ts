import { QueryClient } from "@tanstack/react-query";
import axios from "axios";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        // Don't retry network errors (backend is down)
        if (axios.isAxiosError(error) && !error.response) {
          return false;
        }
        return failureCount < 1;
      },
    },
  },
});
