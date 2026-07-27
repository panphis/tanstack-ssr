import { createFileRoute, useNavigate } from "@tanstack/react-router"
import { useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { PostForm } from "@/features/blog/post-form"
import { useCreatePost } from "@/hooks/react-query/orval/post/post"
import { createPageSeo } from "@/lib/seo"

export const Route = createFileRoute("/posts/new")({
  head: () =>
    createPageSeo({
      title: "写文章",
      description: "创建一篇新的博客文章",
      path: "/posts/new",
      noIndex: true,
    }),
  component: NewPostPage,
})

function NewPostPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const createMutation = useCreatePost({
    mutation: {
      onSuccess: async (post) => {
        toast.success("文章已创建")
        await queryClient.invalidateQueries({ queryKey: ["/post"] })
        void navigate({
          to: "/posts/$postId",
          params: { postId: String(post.id) },
        })
      },
      onError: () => {
        toast.error("创建失败，请稍后重试")
      },
    },
  })

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">写文章</h1>
        <p className="text-muted-foreground mt-1 text-sm">
          使用 Plate 富文本编辑器撰写正文
        </p>
      </header>

      <PostForm
        submitLabel="发布"
        isSubmitting={createMutation.isPending}
        onCancel={() => void navigate({ to: "/posts" })}
        onSubmit={async (values) => {
          await createMutation.mutateAsync({ data: values })
        }}
      />
    </main>
  )
}
