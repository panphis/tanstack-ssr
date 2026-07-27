import { QueryClient  } from "@tanstack/react-query"
import type {DefaultOptions} from "@tanstack/react-query";

export interface RouterContext {
  queryClient: QueryClient
}

const queryConfig = {
  queries: {
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  },
} satisfies DefaultOptions

export function createQueryClient() {
  return new QueryClient({ defaultOptions: queryConfig })
}
