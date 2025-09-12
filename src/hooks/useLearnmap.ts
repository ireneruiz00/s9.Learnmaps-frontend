import { useState, useEffect } from "react";
import { fetchLearnmap, updateLearnmap } from "../api/learnmapApi";

/**
 * Hook ligero para cargar y guardar roadmap (nodos/edges o tags según tu backend).
 * Lo pongo flexible: el backend que tienes actualmente usa `tags`, pero en futuras versiones puedes usar `nodes/edges`.
 */
export const useLearnmap = (id: string) => {
  const [learnmap, setLearnmap] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!id) return
    let mounted = true
    setLoading(true)
    fetchLearnmap(id)
      .then((r) => {
        if (mounted) setLearnmap(r)
      })
      .catch((e) => console.error(e))
      .finally(() => mounted && setLoading(false))
    return () => {
      mounted = false
    }
  }, [id])

  const save = async (patch: any) => {
    if (!id) throw new Error("No learnmap id")
    // combinamos con lo que haya en memoria
    const payload = { ...learnmap, ...patch, lastEditedAt: new Date() }
    const updated = await updateLearnmap(id, payload)
    setLearnmap(updated)
    return updated
  }

  return { learnmap, setLearnmap, loading, save }
}