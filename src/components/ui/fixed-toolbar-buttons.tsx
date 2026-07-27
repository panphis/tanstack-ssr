"use client"

import {
  BoldIcon,
  Heading1Icon,
  Heading2Icon,
  Heading3Icon,
  ItalicIcon,
  QuoteIcon,
  UnderlineIcon,
} from "lucide-react"
import { KEYS } from "platejs"
import { useEditorReadOnly } from "platejs/react"

import { BlockToolbarButton } from "@/components/ui/block-toolbar-button"
import { MarkToolbarButton } from "@/components/ui/mark-toolbar-button"
import { ToolbarGroup } from "@/components/ui/toolbar"
import { TooltipProvider } from "@/components/ui/tooltip"

export function FixedToolbarButtons() {
  const readOnly = useEditorReadOnly()

  if (readOnly) {
    return null
  }

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex w-full flex-wrap items-center gap-0.5">
        <ToolbarGroup>
          <BlockToolbarButton nodeType={KEYS.h1} tooltip="标题 1">
            <Heading1Icon />
          </BlockToolbarButton>
          <BlockToolbarButton nodeType={KEYS.h2} tooltip="标题 2">
            <Heading2Icon />
          </BlockToolbarButton>
          <BlockToolbarButton nodeType={KEYS.h3} tooltip="标题 3">
            <Heading3Icon />
          </BlockToolbarButton>
          <BlockToolbarButton nodeType={KEYS.blockquote} tooltip="引用">
            <QuoteIcon />
          </BlockToolbarButton>
        </ToolbarGroup>

        <ToolbarGroup>
          <MarkToolbarButton nodeType={KEYS.bold} tooltip="加粗 (⌘+B)">
            <BoldIcon />
          </MarkToolbarButton>
          <MarkToolbarButton nodeType={KEYS.italic} tooltip="斜体 (⌘+I)">
            <ItalicIcon />
          </MarkToolbarButton>
          <MarkToolbarButton nodeType={KEYS.underline} tooltip="下划线 (⌘+U)">
            <UnderlineIcon />
          </MarkToolbarButton>
        </ToolbarGroup>
      </div>
    </TooltipProvider>
  )
}
