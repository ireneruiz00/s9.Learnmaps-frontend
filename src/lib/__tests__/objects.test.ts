import { describe, it, expect } from "vitest"
import { serializeNodeForComparison } from "../objects"
import type { Node } from "@xyflow/react"

describe("serializeNodeForComparison", () => {
  it("serializa solo propiedades relevantes", () => {
    const node: Node = {
      id: "node1",
      type: "custom",
      position: { x: 100, y: 200 },
      data: {
        label: "Test",
        color: "#034C53",
        checked: true,
        onChange: () => {},
        extraProp: "should not appear"
      }
    }

    const serialized = serializeNodeForComparison(node)
    expect(serialized).toEqual({
      id: "node1",
      type: "custom",
      position: { x: 100, y: 200 },
      data: { label: "Test", color: "#034C53", checked: true }
    })
  })
})