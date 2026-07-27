import { Link } from "@tanstack/react-router"
import { PencilIcon, Trash2Icon } from "lucide-react"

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
import type { Post } from "@/types/orval"

interface PostListItemProps {
  post: Post
  onDelete: (id: number) => void
  isDeleting?: boolean
}

export function PostListItem({
  post,
  onDelete,
  isDeleting,
}: PostListItemProps) {
  return (
    <article className="flex flex-col gap-3 border-b border-border py-6 last:border-b-0 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0 flex-1 space-y-1.5">
        <h2 className="text-lg font-medium tracking-tight">
          <Link
            to="/posts/$postId"
            params={{ postId: String(post.id) }}
            className="hover:underline"
          >
            {post.title}
          </Link>
        </h2>
        <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
          {post.description}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Button variant="outline" size="sm" asChild>
          <Link to="/posts/$postId/edit" params={{ postId: String(post.id) }}>
            <PencilIcon data-icon="inline-start" />
            编辑
          </Link>
        </Button>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" size="sm" disabled={isDeleting}>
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
              <AlertDialogAction onClick={() => onDelete(post.id)}>
                确认删除
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </article>
  )
}
