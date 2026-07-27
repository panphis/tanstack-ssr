import { createFileRoute, Link } from "@tanstack/react-router"

import { Button } from "@/components/ui/button"
import { createPageSeo } from "@/lib/seo"

export const Route = createFileRoute("/")({
  head: () =>
    createPageSeo({
      title: "首页",
      description: "TanStack Start SSR + Plate 博客",
      path: "/",
      image: "/logo.png",
    }),
  component: App,
})

function App() {
  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Blog SSR</h1>
          <p className="text-muted-foreground mt-2">
            TanStack Start + React Query + Plate 富文本编辑器
          </p>
          <Button className="mt-4" asChild>
            <Link to="/posts">进入博客</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
