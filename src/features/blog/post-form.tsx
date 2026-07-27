"use client"

import { useEffect } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { Value } from "platejs"
import { toast } from "sonner"

import { PlateEditor } from "@/components/editor/plate-editor"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { postFormSchema } from "@/features/blog/post-form-schema"
import type { PostFormValues } from "@/features/blog/post-form-schema"
import {
  EMPTY_PLATE_VALUE,
  hasPlateContent,
  parsePlateContent,
  serializePlateContent,
} from "@/lib/plate"

export interface PostFormProps {
  defaultValues?: Partial<PostFormValues>
  submitLabel?: string
  isSubmitting?: boolean
  onSubmit: (values: PostFormValues) => Promise<void> | void
  onCancel?: () => void
}

export function PostForm({
  defaultValues,
  submitLabel = "保存",
  isSubmitting = false,
  onSubmit,
  onCancel,
}: PostFormProps) {
  const form = useForm<PostFormValues>({
    resolver: zodResolver(postFormSchema),
    defaultValues: {
      title: defaultValues?.title ?? "",
      description: defaultValues?.description ?? "",
      content: defaultValues?.content ?? serializePlateContent(EMPTY_PLATE_VALUE),
    },
  })

  const initialPlateValue: Value = parsePlateContent(
    defaultValues?.content ?? serializePlateContent(EMPTY_PLATE_VALUE),
  )

  useEffect(() => {
    if (defaultValues) {
      form.reset({
        title: defaultValues.title ?? "",
        description: defaultValues.description ?? "",
        content:
          defaultValues.content ?? serializePlateContent(EMPTY_PLATE_VALUE),
      })
    }
  }, [defaultValues, form])

  const handleSubmit = form.handleSubmit(async (values) => {
    const plateValue = parsePlateContent(values.content)
    if (!hasPlateContent(plateValue)) {
      form.setError("content", { message: "内容不能为空" })
      toast.error("请填写文章内容")
      return
    }

    await onSubmit(values)
  })

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FieldGroup>
        <Field data-invalid={!!form.formState.errors.title}>
          <FieldLabel htmlFor="title">标题</FieldLabel>
          <Input
            id="title"
            placeholder="文章标题"
            aria-invalid={!!form.formState.errors.title}
            {...form.register("title")}
          />
          <FieldError errors={[form.formState.errors.title]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.description}>
          <FieldLabel htmlFor="description">描述</FieldLabel>
          <Textarea
            id="description"
            placeholder="一句话摘要，用于列表与 SEO"
            rows={3}
            aria-invalid={!!form.formState.errors.description}
            {...form.register("description")}
          />
          <FieldError errors={[form.formState.errors.description]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.content}>
          <FieldLabel>正文</FieldLabel>
          <Controller
            control={form.control}
            name="content"
            render={({ field }) => (
              <PlateEditor
                key={defaultValues?.content ?? "new"}
                initialValue={
                  field.value
                    ? parsePlateContent(field.value)
                    : initialPlateValue
                }
                onChange={(value) => {
                  field.onChange(serializePlateContent(value))
                }}
              />
            )}
          />
          <FieldError errors={[form.formState.errors.content]} />
        </Field>
      </FieldGroup>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "提交中…" : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={onCancel}
          >
            取消
          </Button>
        )}
      </div>
    </form>
  )
}
