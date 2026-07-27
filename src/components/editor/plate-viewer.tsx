"use client"

import type { Value } from "platejs"
import { Plate, usePlateEditor } from "platejs/react"

import { basicEditorPlugins } from "@/components/editor/plugins"
import { Editor, EditorContainer } from "@/components/ui/editor"
import { EMPTY_PLATE_VALUE } from "@/lib/plate"

interface PlateViewerProps {
  value?: Value
  className?: string
}

/** 详情页只读渲染 Plate 内容 */
export function PlateViewer({
  value = EMPTY_PLATE_VALUE,
  className,
}: PlateViewerProps) {
  const editor = usePlateEditor({
    id: "blog-viewer",
    plugins: basicEditorPlugins,
    value,
    readOnly: true,
  })

  return (
    <Plate editor={editor}>
      <EditorContainer className={className}>
        <Editor variant="none" readOnly className="px-0 py-0" />
      </EditorContainer>
    </Plate>
  )
}
