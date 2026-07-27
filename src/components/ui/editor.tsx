"use client"

import * as React from "react"
import type { VariantProps } from "class-variance-authority"
import type { PlateContentProps } from "platejs/react"

import { cva } from "class-variance-authority"
import { PlateContainer, PlateContent } from "platejs/react"

import { cn } from "@/lib/utils"

const editorContainerVariants = cva(
  "relative w-full cursor-text overflow-y-auto caret-primary selection:bg-brand/25 focus-visible:outline-none",
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      variant: {
        default: "h-full",
        form: "min-h-[240px]",
      },
    },
  },
)

export function EditorContainer({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof editorContainerVariants>) {
  return (
    <PlateContainer
      className={cn(
        "ignore-click-outside/toolbar",
        editorContainerVariants({ variant }),
        className,
      )}
      {...props}
    />
  )
}

const editorVariants = cva(
  cn(
    "group/editor relative w-full cursor-text overflow-x-hidden break-words whitespace-break-spaces",
    "rounded-md focus-visible:outline-none",
    "placeholder:text-muted-foreground/80 **:data-slate-placeholder:text-muted-foreground/80 **:data-slate-placeholder:opacity-100!",
    "[&_strong]:font-bold",
  ),
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      disabled: {
        true: "cursor-not-allowed opacity-50",
      },
      variant: {
        default: "size-full px-4 py-3 text-base",
        form: "min-h-[220px] px-4 py-3 text-base",
        none: "",
      },
    },
  },
)

export type EditorProps = PlateContentProps &
  VariantProps<typeof editorVariants>

export function Editor({
  className,
  disabled,
  variant,
  ...props
}: EditorProps) {
  return (
    <PlateContent
      className={cn(editorVariants({ disabled, variant }), className)}
      disabled={disabled}
      disableDefaultStyles
      {...props}
    />
  )
}

Editor.displayName = "Editor"
