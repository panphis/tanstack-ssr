import { createFileRoute, useNavigate } from "@tanstack/react-router"

import { PostForm } from "@/features/blog/post-form"
import { useCreatePostMutation } from "@/hooks/react-query/post"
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

  const createMutation = useCreatePostMutation({
    onSuccess: (post) => {
      void navigate({
        to: "/posts/$postId",
        params: { postId: String(post.id) },
      })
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
