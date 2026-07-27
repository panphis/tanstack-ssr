import type { Value } from "platejs"

/** 空段落，作为新建文章的默认 content */
export const EMPTY_PLATE_VALUE: Value = [
  {
    type: "p",
    children: [{ text: "" }],
  },
]

/** 将后端 content 字符串解析为 Plate Value；兼容纯文本旧数据 */
export function parsePlateContent(content?: string | null): Value {
  if (!content?.trim()) {
    return EMPTY_PLATE_VALUE
  }

  try {
    const parsed: unknown = JSON.parse(content)
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as Value
    }
  } catch {
    // 非 JSON：当作纯文本段落
  }

  return [
    {
      type: "p",
      children: [{ text: content }],
    },
  ]
}

/** 将 Plate Value 序列化为后端可存的 string */
export function serializePlateContent(value: Value): string {
  return JSON.stringify(value)
}

/** 判断编辑器是否有实质内容（非空文本） */
export function hasPlateContent(value: Value): boolean {
  return value.some((node) => {
    const walk = (n: unknown): boolean => {
      if (!n || typeof n !== "object") return false
      const obj = n as { text?: string; children?: unknown[] }
      if (typeof obj.text === "string" && obj.text.trim().length > 0) {
        return true
      }
      if (Array.isArray(obj.children)) {
        return obj.children.some(walk)
      }
      return false
    }
    return walk(node)
  })
}
