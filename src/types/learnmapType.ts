import type { Node, Edge } from "@xyflow/react"

export interface Learnmap {
  _id: string
  title: string
  description: string
  category: { _id: string; category: string } | string
  visibility: "public" | "private"
  status: string
  tags: string[]
  nodes: Node[]
  edges: Edge[]

  // Opcional: timestamps si vienen de Mongo
  createdAt?: string
  updatedAt?: string
}