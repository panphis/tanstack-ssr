import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { PostForm } from "@/features/blog/post-form"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  getGetPostQueryOptions,
  useGetPost,
  useUpdatePost,
} from "@/hooks/react-query/orval/post/post"
import { createPageSeo } from "@/lib/seo"

export const Route = createFileRoute("/posts/$postId/edit")({
  loader: async ({ context: { queryClient }, params }) => {
    const id = Number(params.postId)
    if (!Number.isFinite(id)) return
    await queryClient.ensureQueryData(getGetPostQueryOptions(id))
  },
  head: ({ match }) =>
    createPageSeo({
      title: "编辑文章",
      description: "编辑博客文章",
      path: `/posts/${match.params.postId}/edit`,
      noIndex: true,
    }),
  component: EditPostPage,
})

function EditPostPage() {
  const { postId } = Route.useParams()
  const id = Number(postId)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: post, isLoading, isError, error } = useGetPost(id)

  const updateMutation = useUpdatePost({
    mutation: {
      onSuccess: async (updated) => {
        toast.success("文章已更新")
        await queryClient.invalidateQueries({ queryKey: ["/post"] })
        await queryClient.invalidateQueries({
          queryKey: [`/post/${updated.id}`],
        })
        void navigate({
          to: "/posts/$postId",
          params: { postId: String(updated.id) },
        })
      },
      onError: () => {
        toast.error("更新失败，请稍后重试")
      },
    },
  })

  if (!Number.isFinite(id)) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-destructive text-sm">无效的文章 ID</p>
      </main>
    )
  }

  if (isLoading) {
    return (
      <main className="mx-auto max-w-3xl space-y-4 px-4 py-10">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-60 w-full" />
      </main>
    )
  }

  if (isError || !post) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-destructive text-sm">
          加载失败：{error instanceof Error ? error.message : "文章不存在"}
        </p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => void navigate({ to: "/posts" })}
        >
          返回列表
        </Button>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">编辑文章</h1>
        <p className="text-muted-foreground mt-1 text-sm">#{post.id}</p>
      </header>

      <PostForm
        key={post.id}
        defaultValues={{
          title: post.title,
          description: post.description,
          content: post.content,
        }}
        submitLabel="保存修改"
        isSubmitting={updateMutation.isPending}
        onCancel={() =>
          void navigate({
            to: "/posts/$postId",
            params: { postId },
          })
        }
        onSubmit={async (values) => {
          await updateMutation.mutateAsync({ id: post.id, data: values })
        }}
      />
    </main>
  )
}
