/**
 * 全站 SEO 默认配置。
 * 部署前请将 `url` 改为生产域名，或通过 VITE_SITE_URL 环境变量注入。
 */
export const siteConfig = {
  name: "SSR",
  /** 页面标题模板，`%s` 为页面标题占位符 */
  titleTemplate: "%s | SSR",
  defaultTitle: "SSR",
  defaultDescription: "TanStack Start SSR 应用",
  url: import.meta.env.VITE_SITE_URL ?? "/",
  defaultOgImage: "/logo.png",
  locale: "zh_CN",
  twitter: {
    handle: "",
    card: "summary_large_image" as const,
  },
}

export type OgType = "website" | "article" | "profile"

export type SchemaType = "WebPage" | "Article" | "WebSite"

export interface PageSeoInput {
  /** 页面标题（不含站点后缀，会经 titleTemplate 格式化） */
  title: string
  /** SERP 摘要，建议 150–160 字符 */
  description: string
  /** 当前页 pathname，如 `/posts/123` */
  path?: string
  /**
   * 页面代表图（绝对或相对 URL）。
   * - SERP 缩略图：写入 JSON-LD 的 `image`，供搜索引擎抓取
   * - 社交分享：同时用于 og:image / twitter:image
   * 建议宽度 ≥ 1200px，比例 16:9 / 4:3 / 1:1
   */
  image?: string
  ogType?: OgType
  /** JSON-LD 类型，默认 WebPage；文章页可用 Article */
  schemaType?: SchemaType
  /** 设为 true 时输出 noindex,nofollow */
  noIndex?: boolean
  keywords?: string[]
  /** 额外 JSON-LD，会与页面默认结构化数据合并为 @graph */
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
}

export interface RouteHead {
  meta: Array<Record<string, string>>
  links?: Array<Record<string, string>>
  scripts?: Array<{ type: string; children: string }>
}

function toAbsoluteUrl(pathOrUrl: string, baseUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl
  }

  const base = baseUrl.replace(/\/$/, "")
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`
  return `${base}${path}`
}

function formatTitle(title: string): string {
  if (siteConfig.titleTemplate.includes("%s")) {
    return siteConfig.titleTemplate.replace("%s", title)
  }
  return title
}

interface PageJsonLdInput {
  title: string
  description: string
  url: string
  image: string
  schemaType: SchemaType
}

/** 生成带 image 的 JSON-LD，用于争取 SERP 结果旁缩略图 */
function createPageJsonLd(input: PageJsonLdInput) {
  const base: Record<string, unknown> = {
    "@type": input.schemaType,
    name: input.title,
    description: input.description,
    url: input.url,
    image: input.image,
  }

  if (input.schemaType === "Article") {
    base.headline = input.title
  }

  return base
}

function mergeJsonLd(
  pageJsonLd: Record<string, unknown>,
  extra?: Record<string, unknown> | Array<Record<string, unknown>>,
) {
  if (!extra) {
    return {
      "@context": "https://schema.org",
      ...pageJsonLd,
    }
  }

  const extras = Array.isArray(extra) ? extra : [extra]
  return {
    "@context": "https://schema.org",
    "@graph": [pageJsonLd, ...extras],
  }
}

/**
 * 生成单页 SEO head 配置，覆盖 SERP 与 Social Preview（OG / Twitter Card）。
 *
 * @example
 * head: () => createPageSeo({
 *   title: "首页",
 *   description: "欢迎访问",
 *   path: "/",
 *   image: "/logo.png",
 * })
 */
export function createPageSeo(input: PageSeoInput): RouteHead {
  const {
    title,
    description,
    path = "/",
    image = siteConfig.defaultOgImage,
    ogType = "website",
    schemaType = ogType === "article" ? "Article" : "WebPage",
    noIndex = false,
    keywords,
    jsonLd,
  } = input

  const pageTitle = formatTitle(title)
  const canonicalUrl = toAbsoluteUrl(path, siteConfig.url)
  const imageUrl = toAbsoluteUrl(image, siteConfig.url)

  const meta: Array<Record<string, string>> = [
    // SERP
    { title: pageTitle },
    { name: "description", content: description },
    ...(keywords?.length
      ? [{ name: "keywords", content: keywords.join(", ") }]
      : []),
    ...(noIndex ? [{ name: "robots", content: "noindex, nofollow" }] : []),

    // Open Graph（Social Preview）
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: imageUrl },
    { property: "og:url", content: canonicalUrl },
    { property: "og:type", content: ogType },
    { property: "og:site_name", content: siteConfig.name },
    { property: "og:locale", content: siteConfig.locale },

    // Twitter Card
    { name: "twitter:card", content: siteConfig.twitter.card },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:url", content: canonicalUrl },
    ...(siteConfig.twitter.handle
      ? [{ name: "twitter:site", content: siteConfig.twitter.handle }]
      : []),
  ]

  const head: RouteHead = {
    meta,
    links: [{ rel: "canonical", href: canonicalUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          mergeJsonLd(
            createPageJsonLd({
              title,
              description,
              url: canonicalUrl,
              image: imageUrl,
              schemaType,
            }),
            jsonLd,
          ),
        ),
      },
    ],
  }

  return head
}

/**
 * 根路由基础 head：charset、viewport、全站默认 meta。
 * 子路由通过 createPageSeo 覆盖 title / description / OG 等字段。
 */
export function createBaseHead(): RouteHead {
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: siteConfig.defaultTitle },
      { name: "description", content: siteConfig.defaultDescription },
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:locale", content: siteConfig.locale },
      { property: "og:type", content: "website" },
      {
        property: "og:image",
        content: toAbsoluteUrl(siteConfig.defaultOgImage, siteConfig.url),
      },
      { name: "twitter:card", content: siteConfig.twitter.card },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico" },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "canonical", href: siteConfig.url },
    ],
  }
}
