import { createFileRoute, Link } from "@tanstack/react-router"
import { useQueryClient } from "@tanstack/react-query"
import { PlusIcon } from "lucide-react"
import { toast } from "sonner"

import { PostListItem } from "@/features/blog/post-list-item"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Skeleton } from "@/components/ui/skeleton"
import {
  getListPostsQueryOptions,
  useDeletePost,
  useListPosts,
} from "@/hooks/react-query/orval/post/post"
import { createPageSeo } from "@/lib/seo"

type PostsSearch = {
  page?: number
  keyword?: string
}

export const Route = createFileRoute("/posts/")({
  validateSearch: (search: Record<string, unknown>): PostsSearch => ({
    page: Number(search.page) > 0 ? Number(search.page) : 1,
    keyword:
      typeof search.keyword === "string" && search.keyword.trim()
        ? search.keyword.trim()
        : undefined,
  }),
  loaderDeps: ({ search }) => ({
    page: search.page,
    keyword: search.keyword,
  }),
  loader: async ({ context: { queryClient }, deps }) => {
    await queryClient.ensureQueryData(
      getListPostsQueryOptions({
        page: deps.page ?? 1,
        limit: 10,
        keyword: deps.keyword,
      }),
    )
  },
  head: () =>
    createPageSeo({
      title: "博客列表",
      description: "浏览、搜索与管理博客文章",
      path: "/posts",
    }),
  component: PostsPage,
})

function PostsPage() {
  const navigate = Route.useNavigate()
  const { page = 1, keyword } = Route.useSearch()
  const queryClient = useQueryClient()

  const { data, isLoading, isError, error, isFetching } = useListPosts({
    page,
    limit: 10,
    keyword,
  })

  const deleteMutation = useDeletePost({
    mutation: {
      onSuccess: async () => {
        toast.success("文章已删除")
        await queryClient.invalidateQueries({ queryKey: ["/post"] })
      },
      onError: () => {
        toast.error("删除失败，请稍后重试")
      },
    },
  })

  const totalPages = data?.meta.totalPages ?? 1

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">博客</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            基于后端 Post API 的增删改查
          </p>
        </div>
        <Button asChild>
          <Link to="/posts/new">
            <PlusIcon data-icon="inline-start" />
            写文章
          </Link>
        </Button>
      </header>

      <form
        className="mb-6 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          const formData = new FormData(event.currentTarget)
          const nextKeyword = String(formData.get("keyword") ?? "").trim()
          void navigate({
            search: {
              page: 1,
              keyword: nextKeyword || undefined,
            },
          })
        }}
      >
        <Input
          name="keyword"
          defaultValue={keyword ?? ""}
          placeholder="搜索标题 / 描述 / 内容"
          className="max-w-sm"
        />
        <Button type="submit" variant="outline">
          搜索
        </Button>
      </form>

      {isLoading ? (
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="space-y-2 border-b py-6">
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <p className="text-destructive text-sm">
          加载失败：{error instanceof Error ? error.message : "未知错误"}
        </p>
      ) : !data?.data.length ? (
        <div className="text-muted-foreground rounded-lg border border-dashed py-16 text-center text-sm">
          暂无文章
          {keyword ? `（关键词：${keyword}）` : ""}
          ，
          <Link to="/posts/new" className="text-foreground underline">
            写第一篇
          </Link>
        </div>
      ) : (
        <div className={isFetching ? "opacity-70 transition-opacity" : ""}>
          {data.data.map((post) => (
            <PostListItem
              key={post.id}
              post={post}
              isDeleting={
                deleteMutation.isPending &&
                deleteMutation.variables.id === post.id
              }
              onDelete={(id) => deleteMutation.mutate({ id })}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="mt-8 flex items-center justify-between text-sm">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() =>
              void navigate({
                search: (prev) => ({ ...prev, page: page - 1 }),
              })
            }
          >
            上一页
          </Button>
          <span className="text-muted-foreground">
            第 {page} / {totalPages} 页（共 {data?.meta.total ?? 0} 篇）
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() =>
              void navigate({
                search: (prev) => ({ ...prev, page: page + 1 }),
              })
            }
          >
            下一页
          </Button>
        </nav>
      )}
    </main>
  )
}
