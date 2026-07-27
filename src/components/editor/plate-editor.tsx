"use client"

import type { Value } from "platejs"
import { Plate, usePlateEditor } from "platejs/react"

import { basicEditorPlugins } from "@/components/editor/plugins"
import { Editor, EditorContainer } from "@/components/ui/editor"
import { FixedToolbar } from "@/components/ui/fixed-toolbar"
import { FixedToolbarButtons } from "@/components/ui/fixed-toolbar-buttons"
import { EMPTY_PLATE_VALUE } from "@/lib/plate"
import { cn } from "@/lib/utils"

export interface PlateEditorProps {
  initialValue?: Value
  onChange?: (value: Value) => void
  placeholder?: string
  readOnly?: boolean
  className?: string
}

export function PlateEditor({
  initialValue = EMPTY_PLATE_VALUE,
  onChange,
  placeholder = "开始写作…",
  readOnly = false,
  className,
}: PlateEditorProps) {
  const editor = usePlateEditor({
    id: "blog-editor",
    plugins: basicEditorPlugins,
    value: initialValue,
  })

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border bg-background shadow-xs",
        "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
        "group-data-[invalid=true]/field:border-destructive group-data-[invalid=true]/field:ring-3 group-data-[invalid=true]/field:ring-destructive/20",
        className,
      )}
    >
      <Plate
        editor={editor}
        readOnly={readOnly}
        onChange={({ value }) => {
          onChange?.(value)
        }}
      >
        {!readOnly && (
          <FixedToolbar>
            <FixedToolbarButtons />
          </FixedToolbar>
        )}
        <EditorContainer variant="form">
          <Editor
            variant="form"
            placeholder={placeholder}
            readOnly={readOnly}
          />
        </EditorContainer>
      </Plate>
    </div>
  )
}
