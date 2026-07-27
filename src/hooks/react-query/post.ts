import { toast } from "sonner"

import {
  useCreatePost,
  useDeletePost,
  useUpdatePost,
} from "@/hooks/react-query/orval/post/post"
import { useQueryClient } from "@/hooks/react-query/query-client"
import type { Post } from "@/types/orval"

type MutationCallbacks<TData> = {
  onSuccess?: (data: TData) => void | Promise<void>
}

export function useCreatePostMutation(
  callbacks?: MutationCallbacks<Post>,
) {
  const queryClient = useQueryClient()

  return useCreatePost({
    mutation: {
      onSuccess: async (post) => {
        toast.success("文章已创建")
        await queryClient.invalidateQueries({ queryKey: ["/post"] })
        await callbacks?.onSuccess?.(post)
      },
      onError: () => {
        toast.error("创建失败，请稍后重试")
      },
    },
  })
}

export function useUpdatePostMutation(
  callbacks?: MutationCallbacks<Post>,
) {
  const queryClient = useQueryClient()

  return useUpdatePost({
    mutation: {
      onSuccess: async (updated) => {
        toast.success("文章已更新")
        await queryClient.invalidateQueries({ queryKey: ["/post"] })
        await queryClient.invalidateQueries({
          queryKey: [`/post/${updated.id}`],
        })
        await callbacks?.onSuccess?.(updated)
      },
      onError: () => {
        toast.error("更新失败，请稍后重试")
      },
    },
  })
}

export function useDeletePostMutation(callbacks?: MutationCallbacks<void>) {
  const queryClient = useQueryClient()

  return useDeletePost({
    mutation: {
      onSuccess: async () => {
        toast.success("文章已删除")
        await queryClient.invalidateQueries({ queryKey: ["/post"] })
        await callbacks?.onSuccess?.(undefined)
      },
      onError: () => {
        toast.error("删除失败，请稍后重试")
      },
    },
  })
}
