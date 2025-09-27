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
  createdAt?: string
  updatedAt?: string
  user: {
    _id: string;
    firstName: string;
    lastName: string;
    username?: string;
  } | string;
}