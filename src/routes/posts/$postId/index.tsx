import { createFileRoute, Link, useNavigate } from "@tanstack/react-router"
import { useQueryClient } from "@tanstack/react-query"
import { PencilIcon, Trash2Icon } from "lucide-react"
import { toast } from "sonner"

import { PlateViewer } from "@/components/editor/plate-viewer"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  getGetPostQueryOptions,
  useDeletePost,
  useGetPost,
} from "@/hooks/react-query/orval/post/post"
import { parsePlateContent } from "@/lib/plate"
import { createPageSeo } from "@/lib/seo"

export const Route = createFileRoute("/posts/$postId/")({
  loader: async ({ context: { queryClient }, params }) => {
    const id = Number(params.postId)
    if (!Number.isFinite(id)) return null
    return queryClient.ensureQueryData(getGetPostQueryOptions(id))
  },
  head: ({ loaderData, match }) => {
    const id = match.params.postId
    return createPageSeo({
      title: loaderData?.title ?? `文章 #${id}`,
      description: loaderData?.description ?? "博客文章详情",
      path: `/posts/${id}`,
      ogType: "article",
    })
  },
  component: PostDetailPage,
})

function PostDetailPage() {
  const { postId } = Route.useParams()
  const id = Number(postId)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: post, isLoading, isError, error } = useGetPost(id)

  const deleteMutation = useDeletePost({
    mutation: {
      onSuccess: async () => {
        toast.success("文章已删除")
        await queryClient.invalidateQueries({ queryKey: ["/post"] })
        void navigate({ to: "/posts" })
      },
      onError: () => {
        toast.error("删除失败，请稍后重试")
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
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-40 w-full" />
      </main>
    )
  }

  if (isError || !post) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-destructive text-sm">
          加载失败：{error instanceof Error ? error.message : "文章不存在"}
        </p>
        <Button asChild variant="outline" className="mt-4">
          <Link to="/posts">返回列表</Link>
        </Button>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Button asChild variant="ghost" size="sm">
          <Link to="/posts">← 返回列表</Link>
        </Button>
        <div className="ml-auto flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link to="/posts/$postId/edit" params={{ postId }}>
              <PencilIcon data-icon="inline-start" />
              编辑
            </Link>
          </Button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                size="sm"
                disabled={deleteMutation.isPending}
              >
                <Trash2Icon data-icon="inline-start" />
                删除
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>确认删除？</AlertDialogTitle>
                <AlertDialogDescription>
                  将永久删除「{post.title}」，此操作不可撤销。
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>取消</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => deleteMutation.mutate({ id: post.id })}
                >
                  确认删除
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>

      <article>
        <header className="mb-8 space-y-3 border-b pb-8">
          <h1 className="text-4xl font-semibold tracking-tight text-balance">
            {post.title}
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            {post.description}
          </p>
        </header>

        <PlateViewer value={parsePlateContent(post.content)} />
      </article>
    </main>
  )
}
