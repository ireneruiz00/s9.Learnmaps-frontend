import { describe, it, expect } from "vitest"
import { cleanNodeData, cleanEdgeData } from "../clean"
import type { Node, Edge } from "@xyflow/react"

describe("cleanNodeData", () => {
  it("elimina funciones del node data", () => {
    const node: Node = {
      id: "node1",
      type: "custom",
      position: { x: 100, y: 200 },
      data: {
        label: "Test Node",
        color: "#034C53",
        onChange: () => {},
        onDisconnect: () => {}
      }
    }

    const cleaned = cleanNodeData(node)
    expect(cleaned.data.label).toBe("Test Node")
    expect(cleaned.data.color).toBe("#034C53")
    expect((cleaned.data as any).onChange).toBeUndefined()
  })

  it("usa valores por defecto si faltan propiedades", () => {
    const node: Node = {
      id: "node1",
      position: { x: 0, y: 0 },
      data: {}
    }
    const cleaned = cleanNodeData(node)
    expect(cleaned.type).toBe("custom")
    expect(cleaned.data.label).toBe("New node")
  })
})

describe("cleanEdgeData", () => {
  it("devuelve edge con propiedades normalizadas", () => {
    const edge: Edge = {
      id: "e1",
      source: "node1",
      target: "node2",
      data: {}
    }
    const cleaned = cleanEdgeData(edge)
    expect(cleaned.type).toBe("smoothstep")
    expect(cleaned.animated).toBe(false)
  })
})
