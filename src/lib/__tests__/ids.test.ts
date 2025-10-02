import { describe, it, expect } from "vitest"
import { generateEdgeId, generateNodeId, getRandomPosition } from "../ids"
import type { Connection } from "@xyflow/react"

describe("generateEdgeId", () => {
  it("genera ID único con handles específicos", () => {
    const params: Connection = {
      source: "node1",
      target: "node2",
      sourceHandle: "bottom",
      targetHandle: "top"
    }
    expect(generateEdgeId(params)).toBe("enode1-bottom_node2-top")
  })

  it("funciona sin handles definidos", () => {
    const params: Connection = {
      source: "node1",
      target: "node2",
      sourceHandle: null,
      targetHandle: null
    }
    expect(generateEdgeId(params)).toBe("enode1-null_node2-null")
  })
})

describe("generateNodeId", () => {
  it("genera ID con prefijo node_", () => {
    const id = generateNodeId()
    expect(id.startsWith("node_")).toBe(true)
  })
})

describe("getRandomPosition", () => {
  it("devuelve coordenadas dentro del rango esperado", () => {
    const pos = getRandomPosition()
    expect(pos.x).toBeGreaterThanOrEqual(100)
    expect(pos.x).toBeLessThanOrEqual(600)
    expect(pos.y).toBeGreaterThanOrEqual(100)
    expect(pos.y).toBeLessThanOrEqual(400)
  })
})
