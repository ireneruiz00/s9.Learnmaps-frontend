import { describe, it, expect } from "vitest"
import { hasChangesOccurred } from "../compare"
import type { Node, Edge } from "@xyflow/react"

describe("hasChangesOccurred", () => {
  it("detecta cuando no hay cambios", () => {
    const nodes: Node[] = [
      { id: "node1", position: { x: 0, y: 0 }, data: { label: "Test", color: "#000", checked: false } }
    ]
    expect(hasChangesOccurred(nodes, nodes, [], [])).toBe(false)
  })

  it("detecta cambios en label", () => {
    const initial: Node[] = [
      { id: "node1", position: { x: 0, y: 0 }, data: { label: "Original", color: "#000", checked: false } }
    ]
    const modified: Node[] = [
      { id: "node1", position: { x: 0, y: 0 }, data: { label: "Modified", color: "#000", checked: false } }
    ]
    expect(hasChangesOccurred(modified, initial, [], [])).toBe(true)
  })

  it("detecta cambios en posición", () => {
    const initial: Node[] = [
      { id: "node1", position: { x: 0, y: 0 }, data: { label: "Test", color: "#000", checked: false } }
    ]
    const moved: Node[] = [
      { id: "node1", position: { x: 100, y: 200 }, data: { label: "Test", color: "#000", checked: false } }
    ]
    expect(hasChangesOccurred(moved, initial, [], [])).toBe(true)
  })

  it("detecta cambios en edges", () => {
    const edges1: Edge[] = []
    const edges2: Edge[] = [{ id: "e1", source: "node1", target: "node2", data: {} }]
    expect(hasChangesOccurred([], [], edges2, edges1)).toBe(true)
  })
})
