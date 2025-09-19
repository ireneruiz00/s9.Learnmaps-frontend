import { useState, useEffect } from "react"
import { getLearnmapById, updateLearnmap, patchLearnmap } from "../services/learnmapService"
import type { Learnmap } from "../types/learnmapType"

/**
 * Hook para cargar y guardar un Learnmap/Roadmap concreto.
 */
export const useLearnmap = (id: string) => {
  const [learnmap, setLearnmap] = useState<Learnmap | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    let mounted = true

    const load = async () => {
      setLoading(true)
      try {
        const data = await getLearnmapById(id)
        if (mounted) {
          setLearnmap(data)
          setError(null)
        }
      } catch (err) {
        console.error("Error fetching learnmap:", err)
        if (mounted) setError("No se pudo cargar el learnmap")
      } finally {
        if (mounted) setLoading(false)
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [id])

  const patch = async (patch: any) => {
    if (!id) throw new Error("No learnmap id")
    try {
      const updated = await patchLearnmap(id, patch)
      setLearnmap((prev) => prev ? { ...prev, ...updated } : updated)
      return updated
    } catch (err) {
      console.error("Error patching learnmap:", err)
      throw err
    }
  }

  const put = async (patch: any) => {
    if (!id) throw new Error("No learnmap id")

    try {
      const updated = await updateLearnmap(id, patch)
      setLearnmap(updated)
      return updated
    } catch (err) {
      console.error("Error saving learnmap:", err)
      throw err
    }
  }

  return { learnmap, setLearnmap, loading, error, patch, put }
}