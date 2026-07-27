"use client"

import * as React from "react"
import { useEditorRef, useEditorSelector } from "platejs/react"

import { ToolbarButton } from "./toolbar"

export function BlockToolbarButton({
  nodeType,
  ...props
}: React.ComponentProps<typeof ToolbarButton> & {
  nodeType: string
}) {
  const editor = useEditorRef()
  const pressed = useEditorSelector(
    (ed) => ed.api.some({ match: { type: nodeType } }),
    [nodeType],
  )

  return (
    <ToolbarButton
      pressed={pressed}
      onClick={() => editor.tf.toggleBlock(nodeType)}
      onMouseDown={(event) => {
        event.preventDefault()
      }}
      {...props}
    />
  )
}
