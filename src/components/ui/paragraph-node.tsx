"use client"

import type { PlateElementProps } from "platejs/react"
import { PlateElement } from "platejs/react"

export function ParagraphElement(props: PlateElementProps) {
  return <PlateElement as="p" className="px-0 py-1" {...props} />
}
