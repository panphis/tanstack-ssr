"use client"

import {
  BlockquotePlugin,
  BoldPlugin,
  H1Plugin,
  H2Plugin,
  H3Plugin,
  ItalicPlugin,
  UnderlinePlugin,
} from "@platejs/basic-nodes/react"
import { ParagraphPlugin } from "platejs/react"

import { BlockquoteElement } from "@/components/ui/blockquote-node"
import {
  H1Element,
  H2Element,
  H3Element,
} from "@/components/ui/heading-node"
import { ParagraphElement } from "@/components/ui/paragraph-node"

export const basicEditorPlugins = [
  ParagraphPlugin.withComponent(ParagraphElement),
  H1Plugin.withComponent(H1Element),
  H2Plugin.withComponent(H2Element),
  H3Plugin.withComponent(H3Element),
  BlockquotePlugin.withComponent(BlockquoteElement),
  BoldPlugin,
  ItalicPlugin,
  UnderlinePlugin,
]
