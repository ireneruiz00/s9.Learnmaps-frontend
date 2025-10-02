import { describe, it, expect } from "vitest"
import { calculateMidpoint } from "../math"

describe("calculateMidpoint", () => {
  it("calcula el punto medio correctamente", () => {
    const source = { x: 0, y: 0 }
    const target = { x: 10, y: 10 }
    expect(calculateMidpoint(source, target)).toEqual({ x: 5, y: 5 })
  })

  it("funciona con valores negativos", () => {
    const source = { x: -10, y: -10 }
    const target = { x: 10, y: 10 }
    expect(calculateMidpoint(source, target)).toEqual({ x: 0, y: 0 })
  })
})
