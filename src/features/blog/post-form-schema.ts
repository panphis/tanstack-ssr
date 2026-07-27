import { z } from "zod"

export const postFormSchema = z.object({
  title: z.string().min(1, "标题不能为空").max(200, "标题最多 200 字"),
  description: z
    .string()
    .min(1, "描述不能为空")
    .max(500, "描述最多 500 字"),
  content: z.string().min(1, "内容不能为空"),
})

export type PostFormValues = z.infer<typeof postFormSchema>
