import { useState, useEffect } from "react"
import { getLearnmapById, updateLearnmap } from "../services/learnmapService"

/**
 * Hook para cargar y guardar un Learnmap/Roadmap concreto.
 */
export const useLearnmap = (id: string) => {
  const [learnmap, setLearnmap] = useState<any | null>(null)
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

  const save = async (patch: any) => {
    if (!id) throw new Error("No learnmap id")

    const payload = {
      ...learnmap,
      ...patch,
      lastEditedAt: new Date().toISOString(),
    }

    try {
      const updated = await updateLearnmap(id, payload)
      setLearnmap(updated)
      return updated
    } catch (err) {
      console.error("Error saving learnmap:", err)
      throw err
    }
  }

  return { learnmap, setLearnmap, loading, error, save }
}