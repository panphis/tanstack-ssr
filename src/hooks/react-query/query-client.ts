import { useQueryClient as useTanStackQueryClient } from "@tanstack/react-query"

/**
 * 统一入口：业务侧请从此处获取 QueryClient，避免散落直接依赖 @tanstack/react-query。
 */
export function useQueryClient() {
  return useTanStackQueryClient()
}
